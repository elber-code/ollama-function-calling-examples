import { promises as fs } from 'fs';
import * as path from 'path';
import * as os from 'os';

const debug = process.env.DEBUG === 'true';
const log = debug ? console.log : () => { };

interface CommandSearchResult {
    query: string;
    matchedCommands: string[];
    message: string;
    totalMatches: number;
}

interface SystemInfoResult {
    platform: string;
    architecture: string;
    hostname: string;
    username: string;
    homeDirectory: string;
    currentDirectory: string;
    nodeVersion: string;
    uptime: string;
    memory: {
        total: string;
        free: string;
        used: string;
    };
    message: string;
}

export async function searchCommandHistory({ query }: { query: string }): Promise<CommandSearchResult> {
    try {
        // Determine history file based on shell
        const homeDir = os.homedir();
        const historyFiles = [
            path.join(homeDir, '.zsh_history'),
            path.join(homeDir, '.bash_history'),
            path.join(homeDir, '.history')
        ];

        let historyContent = '';
        let usedFile = '';

        // Try to read the first existing history file
        for (const historyFile of historyFiles) {
            try {
                await fs.access(historyFile);
                historyContent = await fs.readFile(historyFile, 'utf8');
                usedFile = historyFile;
                log(`📂 Reading history from: ${historyFile}`);
                break;
            } catch (err) {
                continue;
            }
        }

        if (!historyContent) {
            return {
                query,
                matchedCommands: [],
                message: 'Could not find or read history file',
                totalMatches: 0
            };
        }

        // Process history and search for matches
        const lines = historyContent.split('\n');

        // Clean and filter commands
        const allMatches = lines
            .map((line: string) => {
                // Remove zsh_history timestamps if they exist
                return line.replace(/^: \d+:\d+;/, '').trim();
            })
            .filter((line: string) => {
                return line && line.toLowerCase().includes(query.toLowerCase());
            })
            .filter((line: string, index: number, arr: string[]) => {
                // Remove duplicates while preserving order
                return arr.indexOf(line) === index;
            });

        // Get the most recent matches (last 20)
        const matchedCommands = allMatches.slice(-20);

        return {
            query,
            matchedCommands,
            message: `Found ${allMatches.length} command(s) containing "${query}" (showing last ${matchedCommands.length})`,
            totalMatches: allMatches.length
        };

    } catch (error: any) {
        return {
            query,
            matchedCommands: [],
            message: `Error searching history: ${error.message}`,
            totalMatches: 0
        };
    }
}

export async function getSystemInfo(): Promise<SystemInfoResult> {
    try {
        const totalMemory = os.totalmem();
        const freeMemory = os.freemem();
        const usedMemory = totalMemory - freeMemory;

        // Convert bytes to GB
        const formatMemory = (bytes: number) => (bytes / 1024 / 1024 / 1024).toFixed(2) + ' GB';

        // Convert uptime to human readable format
        const uptimeSeconds = os.uptime();
        const hours = Math.floor(uptimeSeconds / 3600);
        const minutes = Math.floor((uptimeSeconds % 3600) / 60);
        const uptimeFormatted = `${hours}h ${minutes}m`;

        return {
            platform: os.platform(),
            architecture: os.arch(),
            hostname: os.hostname(),
            username: os.userInfo().username,
            homeDirectory: os.homedir(),
            currentDirectory: process.cwd(),
            nodeVersion: process.version,
            uptime: uptimeFormatted,
            memory: {
                total: formatMemory(totalMemory),
                free: formatMemory(freeMemory),
                used: formatMemory(usedMemory)
            },
            message: 'System information retrieved successfully'
        };

    } catch (error: any) {
        return {
            platform: 'unknown',
            architecture: 'unknown',
            hostname: 'unknown',
            username: 'unknown',
            homeDirectory: 'unknown',
            currentDirectory: 'unknown',
            nodeVersion: 'unknown',
            uptime: 'unknown',
            memory: {
                total: 'unknown',
                free: 'unknown',
                used: 'unknown'
            },
            message: `Error getting system info: ${error.message}`
        };
    }
}


export const searchCommandHistoryDefinition = {
    type: 'function',
    function: {
        name: 'searchCommandHistory',
        description: 'Search commands in bash/zsh history that contain a specific query',
        parameters: {
            type: 'object',
            required: ['query'],
            properties: {
                query: {
                    type: 'string',
                    description: 'The query or term to search for in command history'
                }
            }
        }
    }
};

export const getSystemInfoDefinition = {
    type: 'function',
    function: {
        name: 'getSystemInfo',
        description: 'Get comprehensive system information including OS, hardware, and runtime details',
        parameters: {
            type: 'object',
            properties: {}
        }
    }
};


export const commands = {
    availableFunctions: {
        searchCommandHistory,
        getSystemInfo
    },
    tools: [
        searchCommandHistoryDefinition,
        getSystemInfoDefinition
    ]
};