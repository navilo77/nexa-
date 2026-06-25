# 🚀 NEXUS - Complete Setup Guide

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Prerequisites](#prerequisites)
3. [Local Development](#local-development)
4. [Database Setup (Supabase)](#database-setup)
5. [Docker Deployment](#docker-deployment)
6. [Production Deployment](#production-deployment)

---

## ⚡ Quick Start

```bash
# Navigate to project
cd "D:/Trae/add on/New folder/nexus"

# Install all dependencies
pnpm install

# Start development servers
pnpm dev
```

**Access:**
- Frontend: http://localhost:4321
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 📦 Prerequisites

### Required Software

| Software | Version | Purpose |
|----------|---------|---------|
| **Node.js** | ≥20.0.0 | Frontend runtime |
| **pnpm** | ≥9.0.0 | Package manager |
| **Python** | 3.11+ | Backend runtime |
| **Docker** (optional) | Latest | Containerization |

### Check Versions
```bash
node --version      # Should be v20+
pnpm --version      # Should be v9+
python --version    # Should be 3.11+
```

### Install Missing Tools

**Windows (Node.js + pnpm):**
```bash
# Download from https://nodejs.org (LTS version)
# Then install pnpm
npm install -g pnpm
```

**Python:**
```bash
# Download from https://python.org
# Or use Windows: winget install python.python.3.11
```

---

## 💻 Local Development

### 1. Install Frontend Dependencies
```bash
cd "D:/Trae/add on/New folder/nexus"
pnpm install
```

### 2. Install Backend Dependencies
```bash
cd apps/api
pip install -r requirements.txt
# OR with uv (faster)
uv pip install -r requirements.txt
cd ../..
```

### 3. Set Up Environment Variables
```bash
# Copy example env file
cp .env.example .env

# Edit .env with your credentials
# Required for: Supabase, Database, AI (optional)
```

### 4. Run Development Servers

**Option A: Run Everything Together**
```bash
pnpm dev
```

**Option B: Run Separately (Recommended for debugging)**

Terminal 1 - Frontend:
```bash
pnpm web
```

Terminal 2 - Backend:
```bash
pnpm api
```

### 5. Verify Everything Works

- ✅ Frontend: Open http://localhost:4321
- ✅ Backend: Open http://localhost:8000/docs
- ✅ Health Check: http://localhost:8000/health

---

## 🗄️ Database Setup (Supabase)

### Step 1: Create Supabase Project

1. Go to https://supabase.com
2. Click "New Project"
3. Choose:
   - Organization: Your org
   - Name: `nexus`
   - Database Password: (save this!)
   - Region: Closest to you

### Step 2: Get Credentials

After project creation:
1. Go to **Settings** → **API**
2. Copy:
   - `Project URL` → `SUPABASE_URL`
   - `anon/public` key → `SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_KEY`

### Step 3: Enable PgVector Extension

1. Go to **Database** → **Extensions**
2. Search for `vector`
3. Click **Enable**

### Step 4: Run Schema

1. Go to **SQL Editor**
2. Click **New Query**
3. Copy content from `infrastructure/supabase_schema.sql`
4. Click **Run**

### Step 5. Update .env File

```bash
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbG...
SUPABASE_SERVICE_KEY=eyJhbG...
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
```

---

## 🐳 Docker Deployment

### Run with Docker Compose

```bash
cd "D:/Trae/add on/New folder/nexus"
docker-compose up -d
```

**Services:**
- `web` - Frontend on port 4321
- `api` - Backend on port 8000

### View Logs
```bash
# All logs
docker-compose logs -f

# Frontend only
docker-compose logs -f web

# Backend only
docker-compose logs -f api
```

### Stop Services
```bash
docker-compose down
```

### Rebuild After Changes
```bash
docker-compose up -d --build
```

---

## 🌐 Production Deployment

### Option 1: Vercel (Frontend) + Railway/Render (Backend)

#### Frontend (Vercel)
```bash
cd apps/web
pnpm build
vercel deploy --prod
```

**vercel.json** (create in apps/web):
```json
{
  "buildCommand": "cd ../.. && pnpm build",
  "outputDirectory": "dist",
  "devCommand": "pnpm dev",
  "framework": "astro"
}
```

#### Backend (Railway/Render)

1. Push code to GitHub
2. Connect Railway/Render to repo
3. Set root: `apps/api`
4. Build command: `pip install -r requirements.txt`
5. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

### Option 2: Docker + VPS (DigitalOcean, Hetzner)

```bash
# Push to server
scp -r . user@your-server:/opt/nexus

# SSH to server
ssh user@your-server

# Install Docker
curl -fsSL https://get.docker.com | sh

# Run
cd /opt/nexus
docker-compose up -d
```

### Option 3: Full Docker Stack (with Database)

Create `docker-compose.prod.yml`:
```yaml
version: "3.8"
services:
  web:
    build:
      context: .
      dockerfile: infrastructure/docker/web.Dockerfile
    ports:
      - "80:4321"
    depends_on:
      - api

  api:
    build:
      context: ./apps/api
      dockerfile: ../../infrastructure/docker/api.Dockerfile
    environment:
      - DATABASE_URL=postgresql://postgres:${DB_PASSWORD}@db:5432/nexus
      - SUPABASE_URL=${SUPABASE_URL}
      - SUPABASE_KEY=${SUPABASE_KEY}
    depends_on:
      - db

  db:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: nexus
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./infrastructure/supabase_schema.sql:/docker-entrypoint-initdb.d/init.sql

volumes:
  postgres_data:
```

Run:
```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

## 🔑 Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Run all apps in dev mode |
| `pnpm web` | Run only frontend (port 4321) |
| `pnpm api` | Run only backend (port 8000) |
| `pnpm build` | Build everything for production |
| `pnpm preview` | Preview production build locally |
| `pnpm lint` | Run linters on all packages |

---

## 🧪 Testing

### Frontend
```bash
cd apps/web
pnpm check    # TypeScript check
pnpm astro check
```

### Backend
```bash
cd apps/api
# Test health endpoint
curl http://localhost:8000/health

# Test API docs
# Open http://localhost:8000/docs
```

---

## 🚨 Troubleshooting

### Port Already in Use
```bash
# Frontend: Edit astro.config.mjs
devOptions: { port: 4322 }

# Backend: Change port in command
uvicorn main:app --port 8001
```

### pnpm Install Fails
```bash
# Clear cache
pnpm store prune
rm -rf node_modules
pnpm install
```

### Python Dependencies Error
```bash
# Use uv instead of pip
pip install uv
uv pip install -r requirements.txt
```

### Docker Build Fails
```bash
# Check Dockerfile paths in docker-compose.yml
# Ensure infrastructure/docker/*.Dockerfile exist
docker-compose config  # Validate config
```

### Supabase Connection Error
- Verify `.env` file has correct credentials
- Check PgVector extension is enabled
- Test connection in Supabase dashboard

---

## 📚 Next Steps

1. ✅ **Run locally** - `pnpm dev`
2. ✅ **Set up Supabase** - Database + PgVector
3. ✅ **Add your content** - Projects, knowledge, research
4. ✅ **Customize design** - Colors, animations, 3D scenes
5. ✅ **Deploy** - Vercel + Railway or Docker VPS

---

## 🎯 Project Structure Overview

```
nexus/
├── apps/
│   ├── web/              # Astro + React frontend
│   │   ├── src/
│   │   │   ├── components/   # UI components
│   │   │   ├── pages/        # Astro pages
│   │   │   └── styles/       # Global styles
│   │   └── package.json
│   │
│   └── api/              # FastAPI backend
│       ├── routers/        # API endpoints
│       ├── main.py         # App entry
│       └── requirements.txt
│
├── packages/             # Shared packages
│   ├── shared-types/
│   ├── ui-components/
│   └── utils/
│
├── infrastructure/
│   ├── docker/           # Dockerfiles
│   └── supabase_schema.sql
│
├── docs/                 # Documentation
├── .agents/              # AI agent configs
│
├── docker-compose.yml    # Docker orchestration
├── turbo.json            # Turborepo config
├── pnpm-workspace.yaml   # pnpm workspace
└── README.md             # This file
```

---

## 🌍 Long-Term Vision

NEXUS is designed to evolve:
- **v1.0** ✅ Digital Research Station (Current)
- **v1.1** 🔄 Better RAG, Search, Memory
- **v1.5** ⏳ AI Agent Ecosystem
- **v2.0** ⏳ Spatial Computing (VR/AR)
- **v3.0** ⏳ AI Native Personal OS

---

## 📞 Support

- **Docs:** https://hermes-agent.nousresearch.com/docs
- **Astro:** https://docs.astro.build
- **FastAPI:** https://fastapi.tiangolo.com
- **Supabase:** https://supabase.com/docs

**Motto:** *Learn Relentlessly. Build Intelligently. Experiment Fearlessly. Create for the Future.*