# Chat Application

A full-stack chat application with conversation memory, powered by Google Gemini and ChromaDB.

- **Backend:** NestJS API with RAG-based conversation history
- **Frontend:** Next.js React UI with real-time chat interface

## Prerequisites

- Node.js 22+
- pnpm 10+
- Docker and Docker Compose

## Quick Start (Docker Compose)

1. Set up environment variables:

```bash
cp backend/.env.example backend/.env
# Edit backend/.env and add your Google Gemini API key
```

2. Start all services:

```bash
docker compose up --build
```

This starts three services:

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:3005 |
| ChromaDB | http://localhost:8000 |

## Local Development

### Backend

```bash
cd backend
pnpm install
cp .env.example .env
# Edit .env with your values
```

Start ChromaDB (required for conversation memory):

```bash
npx chroma run
```

Start the backend in watch mode:

```bash
pnpm start:dev
```

The API will be available at `http://localhost:3005`.

### Frontend

```bash
cd frontend
pnpm install
pnpm dev
```

The UI will be available at `http://localhost:3000`.

The frontend proxies API calls to the backend via a Next.js API route. Set the `BACKEND_URL` environment variable to point to the backend (defaults to `http://localhost:3005`).

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `GOOGLE_GENAI_API_KEY` | Google Gemini API key |
| `CHROMA_HOST` | ChromaDB server host |
| `CHROMA_PORT` | ChromaDB server port |

### Frontend

| Variable | Description |
|----------|-------------|
| `BACKEND_URL` | Backend API URL (set automatically in Docker Compose) |

## API

### POST /chat

Send a message and receive a reply.

**Request:**

```json
{
  "message": "Hello!",
  "chatId": "optional-existing-chat-id"
}
```

- `message` (required) — The user's message.
- `chatId` (optional) — An existing conversation ID. If omitted, a new conversation is created.

**Response:**

```json
{
  "reply": "Hi! How can I help you?",
  "chatId": "uuid-of-the-conversation"
}
```

Use the returned `chatId` in subsequent requests to continue the conversation with context.

**Example — New conversation:**

```bash
curl -X POST http://localhost:3005/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello"}'
```

**Example — Continue conversation:**

```bash
curl -X POST http://localhost:3005/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What did I say?", "chatId": "<chatId-from-previous-response>"}'
```

## Project Structure

```
challenge/
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── .env.example
│   └── src/
│       ├── app.module.ts
│       ├── chat.controller.ts
│       ├── chat.service.ts
│       ├── llm.service.ts
│       ├── vector.service.ts
│       ├── app.dto.ts
│       └── rate-limit.guard.ts
└── frontend/
    ├── Dockerfile
    └── src/
        └── app/
            ├── page.tsx
            └── api/chat/route.ts
```

## Available Scripts

### Backend

| Command | Description |
|---------|-------------|
| `pnpm start:dev` | Start in watch mode |
| `pnpm build` | Build for production |
| `pnpm start:prod` | Run production build |
| `pnpm test` | Run unit tests |
| `pnpm lint` | Lint and fix |

### Frontend

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Build for production |
| `pnpm start` | Run production build |
| `pnpm lint` | Lint |
