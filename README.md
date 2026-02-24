# OrchAI Backend

A Node.js Express backend for a multi-agent AI orchestration system using Ollama.

## Project Structure

```
orchAI/
│
├── server.js                    # Main Express server
├── agents/                      # Individual AI agents
│     ├── backendAgent.js        # Backend Architect agent
│     ├── frontendAgent.js       # Frontend Developer agent
│     ├── databaseAgent.js       # Database Designer agent
│     ├── securityAgent.js       # Security Auditor agent
│     └── testAgent.js           # Test Engineer agent
│
└── orchestrator/                # Orchestration logic
      └── workflowEngine.js      # Sequential workflow engine
```

## Features

- Multi-agent AI system with 5 specialized agents
- Sequential orchestration: Backend → Database → Frontend → Test → Security
- RESTful API with Express
- Integration with local Ollama instance using Mistral model

## Agents

1. **Backend Architect**: Designs REST API structure, endpoints, and business logic
2. **Database Designer**: Creates normalized database schemas with tables, fields, and relationships
3. **Frontend Developer**: Generates clean UI structure and component architecture
4. **Test Engineer**: Generates unit test cases and edge cases
5. **Security Auditor**: Identifies vulnerabilities and suggests cybersecurity fixes

## Prerequisites

- Node.js (v14 or higher)
- Ollama running locally on port 11434
- Mistral model pulled in Ollama (`ollama pull mistral`)

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and configure environment variables if needed

## Usage

1. Ensure Ollama is running locally on port 11434 with a model available
2. Start the server:
   ```bash
   npm start
   ```
   Or for development:
   ```bash
   npm run dev
   ```

3. The server will run on http://localhost:3000

## Workflow

The system orchestrates agents in this sequential order:
1. **Backend Agent** - Designs REST API structure
2. **Database Agent** - Creates normalized database schema  
3. **Frontend Agent** - Generates UI components and architecture
4. **Test Agent** - Creates unit tests and edge cases
5. **Security Agent** - Performs cybersecurity audit

Each agent receives the same task input but provides specialized analysis from their domain expertise.

## API Endpoints

### POST /generate
Generates orchestrated AI responses for a given task.

**Request Body:**
```json
{
  "task": "Build a user authentication system"
}
```

**Example Response:**
```json
{
  "backend": "REST API endpoints: POST /auth/login, POST /auth/register, GET /auth/profile...",
  "database": "Users table: id (PK), email (UNIQUE), password_hash, created_at...",
  "frontend": "Login component with email/password inputs, validation, and error handling...",
  "tests": "Unit tests for login validation, edge cases for empty fields, SQL injection attempts...",
  "security": "Vulnerabilities: Password storage, rate limiting needed, JWT token validation..."
}
```

### GET /health
Health check endpoint.

## Configuration

- Ollama URL: `http://localhost:11434/api/generate`
- Model: `mistral` (configurable via `OLLAMA_MODEL` environment variable)
- Port: 3000 (configurable via `PORT` environment variable)

## Error Handling

The API includes proper error handling for:
- Missing task in request
- Ollama connection failures
- Internal server errors

## Development

- Modular architecture with separate agent files in `agents/` directory
- Orchestration logic centralized in `orchestrator/workflowEngine.js`
- Uses async/await for sequential agent execution
- Environment-based configuration with `.env` support
- Includes comprehensive error handling and logging