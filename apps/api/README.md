# 🚀 NEXUS API - FastAPI Backend

## Quick Start

### 1. Create Virtual Environment (Optional but Recommended)
```bash
cd apps/api
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
# Or with uv (faster)
uv pip install -r requirements.txt
```

### 3. Set Environment Variables
```bash
# Create .env file
cp ../../.env.example .env
# Edit .env with your Supabase credentials
```

### 4. Run Development Server
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
Access at: http://localhost:8000
API Docs: http://localhost:8000/docs

## 📡 API Endpoints

### Health Check
- `GET /health` - API health status

### Projects
- `GET /api/v1/projects` - List all projects
- `GET /api/v1/projects/{id}` - Get project by ID
- `POST /api/v1/projects` - Create new project
- `PUT /api/v1/projects/{id}` - Update project
- `DELETE /api/v1/projects/{id}` - Delete project

### Knowledge
- `GET /api/v1/knowledge` - List knowledge items
- `GET /api/v1/knowledge/search?q=query` - Search knowledge
- `GET /api/v1/knowledge/similar?id=xxx` - Find similar items (vector search)
- `POST /api/v1/knowledge` - Add knowledge item
- `DELETE /api/v1/knowledge/{id}` - Delete item

### AI Assistant
- `POST /api/v1/ai/chat` - Chat with AI assistant
- `GET /api/v1/ai/conversation/{id}` - Get conversation history
- `DELETE /api/v1/ai/conversation/{id}` - Clear conversation

## 🛠 Tech Stack

- **Framework:** FastAPI
- **Database:** Supabase (PostgreSQL + PgVector)
- **Vector Search:** PgVector 1536 dimensions (OpenAI compatible)
- **Server:** Uvicorn
- **Validation:** Pydantic

## 📁 Structure

```
apps/api/
├── routers/
│   ├── health.py          # Health check endpoint
│   ├── projects.py        # Projects CRUD
│   ├── knowledge.py       # Knowledge + vector search
│   └── ai_assistant.py    # AI chat + RAG
├── main.py                # FastAPI app initialization
├── requirements.txt       # Python dependencies
└── .env                   # Environment variables (create from .env.example)
```

## 🔧 Configuration

### Environment Variables (`.env`)
```bash
SUPABASE_URL=your_project_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_KEY=your_service_key
DATABASE_URL=postgresql://...
OPENAI_API_KEY=sk-...  # For embeddings
```

## 🧪 Test API

```bash
# Health check
curl http://localhost:8000/health

# List projects
curl http://localhost:8000/api/v1/projects

# Chat with AI
curl -X POST http://localhost:8000/api/v1/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is NEXUS?"}'
```

## 🐳 Docker

From project root:
```bash
docker-compose up api
```

## 🚨 Troubleshooting

### Supabase connection error
- Check `.env` file exists
- Verify `SUPABASE_URL` and keys are correct
- Test connection in Supabase dashboard

### Port already in use
```bash
uvicorn main:app --reload --port 8001
```

## 📚 Resources

- [FastAPI Docs](https://fastapi.tiangolo.com)
- [Supabase](https://supabase.com/docs)
- [PgVector](https://github.com/pgvector/pgvector)