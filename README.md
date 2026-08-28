# RAG AI Chat System

Complete full-stack **Retrieval-Augmented Generation (RAG)** chat application.

## Architecture

```
┌─────────────────┐     ┌──────────────────────┐     ┌─────────────────────┐
│  React + Vite   │────▶│  Node.js + Express   │────▶│  Python FastAPI     │
│  (Frontend)     │     │  + MongoDB          │     │  (RAG Engine)       │
│  Port 5173      │     │  Port 5000           │     │  Port 8000          │
└─────────────────┘     └──────────────────────┘     └─────────────────────┘
                                   │                           │
                                   │                           │
                              MongoDB                    FAISS + Embeddings
                           (Users, Chats,               (sentence-transformers)
                            Documents)                   + Optional OpenAI
```

### Tech Stack

| Layer       | Technology                                      |
|-------------|-------------------------------------------------|
| Frontend    | React 18, Vite, Tailwind CSS, React Router      |
| Backend     | Node.js, Express.js, MongoDB (Mongoose), JWT    |
| RAG Service | Python, FastAPI, LangChain, FAISS, HuggingFace  |
| LLM         | OpenAI (optional) or Demo mode                  |

---

## Features

- User authentication (Register / Login with JWT)
- Document upload (PDF, TXT, MD, DOCX)
- Automatic chunking + embedding (local sentence-transformers)
- Vector search with FAISS
- RAG-powered chat answers with source citations
- Chat history persistence
- Multiple conversations
- Modern dark UI
- Works without OpenAI key (demo retrieval mode)

---

## Prerequisites

- Node.js 18+
- Python 3.10+
- MongoDB (local or Atlas)
- (Optional) OpenAI API key for real LLM answers

---

## Quick Start

### 1. MongoDB

Make sure MongoDB is running:

```bash
# Local
mongod

# Or use MongoDB Atlas connection string
```

### 2. Python RAG Service

```bash
cd python-rag

# Create virtual environment
python -m venv venv

# Activate
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# (Optional) Add OpenAI key
cp .env.example .env
# Edit .env → OPENAI_API_KEY=sk-...

# Start
python run.py
# → http://localhost:8000
# Docs: http://localhost:8000/docs
```

> First run will download the embedding model (all-MiniLM-L6-v2 ~90 MB).

### 3. Node.js Backend

```bash
cd backend

npm install

cp .env.example .env
# Edit if needed (MongoDB URI, JWT secret, Python URL)

# Create uploads folder (auto-created on start)
mkdir -p uploads

npm run dev
# → http://localhost:5000
```

### 4. React Frontend

```bash
cd frontend

npm install

npm run dev
# → http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## Environment Variables

### Backend (backend/.env)

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/rag_ai_chat
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=7d
PYTHON_RAG_URL=http://127.0.0.1:8000
```

### Python (python-rag/.env)

```
OPENAI_API_KEY=sk-...          # optional
OPENAI_MODEL=gpt-4o-mini       # optional
```

---

## API Overview

### Auth
- POST /api/auth/register – { name, email, password }
- POST /api/auth/login – { email, password }
- GET  /api/auth/me – current user (Bearer token)

### Chats
- GET    /api/chats
- POST   /api/chats
- GET    /api/chats/:id
- DELETE /api/chats/:id
- POST   /api/chats/message – { message, chatId? }

### Documents
- POST   /api/documents/upload – multipart form file
- GET    /api/documents
- DELETE /api/documents/:id

### Python RAG
- POST /ingest – upload document
- POST /query – { question, top_k?, chat_history? }
- DELETE /documents/{doc_id}
- GET /health

---

## Project Structure

```
rag-ai-chat/
├── backend/                 # Node.js + Express + MongoDB
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
├── python-rag/              # FastAPI RAG microservice
│   ├── app/
│   │   ├── main.py
│   │   ├── rag_engine.py
│   │   └── config.py
│   ├── requirements.txt
│   ├── run.py
│   └── .env.example
│
├── frontend/                # React + Vite
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## How RAG Works

1. Upload → File is sent to Python service
2. Chunk → Text is split into overlapping chunks
3. Embed → Each chunk is converted to a vector (MiniLM)
4. Store → Vectors stored in FAISS index
5. Query → User question is embedded → similarity search → top-k chunks
6. Generate → Context + question sent to LLM (or demo template)
7. Respond → Answer + source citations returned to frontend

---

## Demo Mode (No OpenAI Key)

If OPENAI_API_KEY is not set, the system still works:
- Documents are indexed correctly
- Retrieval returns real relevant chunks
- Answer is a formatted display of the retrieved context

This is perfect for testing the full pipeline.

---

## License

MIT – free to use and modify.
# Rag_Ai_System
