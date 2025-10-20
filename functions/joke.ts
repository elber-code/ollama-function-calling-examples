export async function fetchJoke({ lang }: { lang?: string }) {
    const response = await fetch(`https://v2.jokeapi.dev/joke/Any?lang=${lang || 'en'}`);
    const data = await response.json();
    return data;
}

export const fetchJokeToolDefinition = {
    type: 'function',
    function: {
        name: 'fetchJoke',
        description: 'Fetch a random joke from JokeAPI',
        parameters: {
            type: 'object',
            properties: {
                lang: {
                    type: 'string',
                    description: 'The language of the joke',
                    default: 'en'
                }
            }
        }
    }
};

export const joke = {
    availableFunctions: {
        fetchJoke
    },
    tools: [
        fetchJokeToolDefinition
    ]
};