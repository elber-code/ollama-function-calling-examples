import ollama from 'ollama';
import { fetchJoke, fetchJokeToolDefinition } from '../functions/joke';
import { fetchCountryData, fetchCountryDataToolDefinition } from '../functions/countries';
import readline from 'readline';

// Configuration
const debug = process.env.DEBUG === 'true';
const model = process.env.MODEL || 'granite4:tiny-h';
const log = debug ? console.log : () => { };

// Mapping of available functions
const availableFunctions = {
    fetchJoke: fetchJoke,
    fetchCountryData: fetchCountryData
};

const tools = [fetchJokeToolDefinition, fetchCountryDataToolDefinition];

// Chat processing function
const messages: { role: string; content: string }[] = [];

async function processMessage(message?: { role: string; content: string }): Promise<void> {

    if (message)
        messages.push(message);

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

        await processMessage(); // Process tool outputs

    } else {
        console.log('Response:\n', response.message.content); // response
    }
}

// Create readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Export the main function
export async function main() {
    function question(): void {
        rl.question('👤 You: ', async (userInput: string) => {
            if (userInput.toLowerCase().trim() === 'exit') {
                rl.close();
                return;
            }

            if (userInput.trim() === '') {
                question();
                return;
            }

            console.log('\n' + '─'.repeat(50));
            await processMessage({ role: 'user', content: userInput });
            console.log('\n\n' + '─'.repeat(50));
            question();
        });
    }

    const systemMessage = process.argv.slice(2).join(' ') || 'You are a helpful assistant.';
    messages.push({ role: 'system', content: systemMessage });
    question();
}

// Execute the function if this file is run directly
if (require.main === module) {
    main().catch(console.error);
}