# Chat Interface with Function Calling

Interactive chat interface that builds upon the basic Ollama example with enhanced function calling capabilities.

## Evolution Path

1. **Basic** (`../basic/`) - Simple command-line tool with two functions
2. **Chat Basic** (`basic.ts`) - Interactive chat interface (advancement of basic)
3. **Chat Advanced** (`index.ts`) - Modular function system (advancement of basic chat)

## Features

- Interactive chat with AI
- Modular function system
- Dynamic function loading
- Persistent conversation context
- Type "exit" to end chat

## Available Functions

- **Commands**: Search command history, get system info
- **Jokes**: Fetch random jokes
- **Extensible**: Easy to add new function modules

## Usage

```bash
# Interactive chat
npx ts-node index.ts

# With custom system message
npx ts-node index.ts "You are a helpful assistant"

# Always respond in Spanish
npx ts-node index.ts "Responde siempre en español"
```

## Shortcut Setup (Optional)

For convenience, you can set up a shell alias. Add this to your `.zshrc`:

```bash
q() {
    npx ts-node ${PWD}/index.ts "$@"
}
```

Then reload your shell configuration (from chat directory):
```bash
source .zshrc
```

Now you can use the shortcut:
```bash
q
q "You are a helpful assistant"
q "Responde siempre en español"
```


## Example

```
👤 You: What's my system information?
🤖 AI: [Shows system details]

👤 You: Find git commands in my history
🤖 AI: [Searches and shows git commands]

👤 You: exit
```

## Key Differences

| Version | Interface | Functions | Architecture |
|---------|-----------|-----------|--------------|
| Basic | Single command | 2 hardcoded | Simple |
| Chat Basic | Interactive | 2 hardcoded | Simple |
| Chat Advanced | Interactive | Modular system | Extensible |

## Adding Functions

1. Create module in `../functions/`
2. Import and add to `functions` array in `index.ts`

## Requirements

- Node.js + TypeScript
- Ollama running
- Internet connection