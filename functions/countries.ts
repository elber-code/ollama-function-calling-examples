
export async function fetchCountryData({ country }: { country: string }) {
    const response = await fetch(`https://restcountries.com/v3.1/name/${country}`);
    const data = await response.json();
    return data;
}

export const fetchCountryDataToolDefinition = {
    type: 'function',
    function: {
        name: 'fetchCountryData',
        description: 'Fetch country data from RestCountries API',
        parameters: {
            type: 'object',
            required: ['country'],
            properties: {
                country: { type: 'string', description: 'Name of the country to fetch data for' }
            }
        }
    }
};


export const countries = {
    availableFunctions: {
        fetchCountryData
    },
    tools: [
        fetchCountryDataToolDefinition
    ]
};