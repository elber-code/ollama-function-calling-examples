# Ollama Examples Project

Collection of examples demonstrating how to use Ollama with TypeScript for AI assistants with function calling capabilities.

## Examples

### 📁 Basic (`/basic/`)
Simple command-line tool with function calling.

**Usage:**
```bash
cd basic
npx ts-node index.ts "tell me a joke"
```

### 💬 Chat (`/chat/`)
Interactive chat interface with modular function system.

**Usage:**
```bash
cd chat
npx ts-node index.ts "Responde siempre en español"
```

## Evolution Path

**Basic** → **Chat** shows progression from simple tool calling to interactive AI assistants.

## Available Functions

- **Jokes**: Random jokes from JokeAPI
- **Countries**: Country information from RestCountries API
- **Commands**: System command history search
- **System**: Get system information

## Requirements

- Node.js + TypeScript
- Ollama installed and running
- Internet connection

## Quick Start

```bash
# Install dependencies
npm install ollama

# Try basic example
cd basic && npx ts-node index.ts "hello"

# Try chat example
cd chat && npx ts-node index.ts
```

Each folder contains its own detailed README with specific instructions.

## Global Shortcuts (Optional)

For convenience, you can add these functions to your global shell configuration (`~/.zshrc` or `~/.bashrc`) to use the examples from anywhere:

```bash
# Basic example shortcut
basic-ollama() {
    npx ts-node /path/to/project/basic/index.ts "$@"
}

# Chat example shortcut
chat-ollama() {
    npx ts-node /path/to/project/chat/index.ts "$@"
}

# Or use a simple 'q' for chat
q() {
    npx ts-node /path/to/project/chat/index.ts "$@"
}
```

Replace `/path/to/project/` with your actual project path, then reload your shell:
```bash
source ~/.zshrc
```

Now you can use them from anywhere:
```bash
basic-ollama "tell me a joke"
chat-ollama "Responde siempre en español"
q "what's my system info?"
```