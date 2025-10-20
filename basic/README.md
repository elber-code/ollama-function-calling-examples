
# Basic Ollama Usage Example

This is a basic example demonstrating how to use Ollama with TypeScript to create an AI assistant with function calling capabilities.

## Features

- **Function Calling**: Demonstrates how to integrate external APIs with Ollama
- **Two Example Functions**:
  - `fetchJoke`: Fetches random jokes from JokeAPI
  - `fetchCountryData`: Retrieves country information from RestCountries API
- **Command Line Interface**: Easy to use from terminal
- **TypeScript**: Fully typed for better development experience

## Installation

Make sure you have the required dependencies installed:

```bash
npm install ollama
```

## Usage

### Basic Command
```bash
npx ts-node index.ts "tell me a joke"
```

### Alternative Syntax
```bash
npx ts-node index.ts tell me a joke
```

### Example Queries

**Get country information:**
```bash
npx ts-node index.ts "give me information about Mexico"
```

## Shortcut Setup (Optional)

For convenience, you can set up a shell alias. Add this to your `.zshrc`:

```bash
q() {
    npx ts-node ${PWD}/index.ts "$@"
}
```

Then reload your shell configuration:
```bash
source .zshrc
```

Now you can use the shortcut:
```bash
q "tell me a joke"
q "information about Japan"
```

## How it Works

1. **User Input**: The script takes your message as command line arguments
2. **AI Processing**: Ollama processes the message and determines if function calls are needed
3. **Function Execution**: If the AI decides to use a function, it calls the appropriate API
4. **Response Generation**: The AI generates a natural language response based on the function results

## Available Functions

### fetchJoke
- **Source**: [JokeAPI](https://v2.jokeapi.dev/)
- **Purpose**: Fetches random jokes
- **Parameters**: None

### fetchCountryData
- **Source**: [RestCountries API](https://restcountries.com/)
- **Purpose**: Retrieves detailed country information
- **Parameters**: Country name

## Model Configuration

The example uses `granite4:tiny-h` model by default. You can modify the model in `index.ts`:

```typescript
const model = 'granite4:tiny-h';
```

## Extending the Example

To add more functions:

1. Create your function (async)
2. Define the tool definition object
3. Add both to the `availableFunctions` and `tools` arrays
4. The AI will automatically be able to use your new function

## Requirements

- Node.js
- TypeScript
- Ollama installed and running
- Internet connection (for API calls)