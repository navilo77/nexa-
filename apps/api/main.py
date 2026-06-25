from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import projects, knowledge, ai_assistant, health

app = FastAPI(
    title="NEXUS API",
    description="Backend API for NEXUS — The Digital Research Station",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4321", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(health.router, tags=["Health"])
app.include_router(projects.router, prefix="/api/v1/projects", tags=["Projects"])
app.include_router(knowledge.router, prefix="/api/v1/knowledge", tags=["Knowledge"])
app.include_router(ai_assistant.router, prefix="/api/v1/ai", tags=["AI Assistant"])
