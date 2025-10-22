import ollama from 'ollama';
import { fetchJoke, fetchJokeToolDefinition } from '../functions/joke';
import { fetchCountryData, fetchCountryDataToolDefinition } from '../functions/countries';
import { searchCommandHistory, searchCommandHistoryDefinition } from '../functions/commands';

// Configuration
const debug = process.env.DEBUG === 'true' || false;
const model = process.env.MODEL || 'granite4:tiny-h';
const log = debug ? console.log : () => { };

// Mapeo de funciones disponibles
const availableFunctions = {
    fetchJoke: fetchJoke,
    fetchCountryData: fetchCountryData,
    searchCommandHistory: searchCommandHistory
};

const tools = [fetchJokeToolDefinition, fetchCountryDataToolDefinition, searchCommandHistoryDefinition];

// Export the main function
export async function main() {
    // Get message from command line arguments
    const userMessage = process.argv.slice(2).join(' ') || 'Tell me a joke';
    log('Question:', userMessage);

    const messages: { role: string; content: string }[] = [
        { role: 'user', content: userMessage }
    ];

    const response = await ollama.chat({ // Initial request 
        model: model,
        messages: messages,
        tools: tools
    });

    if (response.message.tool_calls) { // If there are tool calls

        messages.push(response.message); // Add model response to messages

        for (const tool of response.message.tool_calls) {

            const functionName = tool.function.name as keyof typeof availableFunctions;
            const functionToCall = availableFunctions[functionName];

            if (functionToCall) {
                log(`\n🔧 Executing: ${functionName}`);
                const output = await functionToCall(tool.function.arguments as any); // Call the function
                messages.push({
                    role: 'tool',
                    content: JSON.stringify(output),
                });
            } else {
                log(`❌ Function ${functionName} not found`);
            }
        }

        const toolsResponse = await ollama.chat({ // Process tool outputs
            model: model,
            messages: messages
        });

        console.log(toolsResponse.message.content); // response
    } else {
        console.log(response.message.content); // response
    }
}

// Execute the function if this file is run directly
if (require.main === module) {
    main().catch(console.error);
}