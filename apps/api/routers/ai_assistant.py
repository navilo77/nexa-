from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter()

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage] = []

class ChatResponse(BaseModel):
    response: str
    model: str = "nexus-assistant-v1"

DEMO_KNOWLEDGE = {
    "nexus": "NEXUS is a living digital ecosystem — part portfolio, part knowledge OS. Built with Astro 7, React, FastAPI, and Supabase with PgVector for AI-powered search.",
    "projects": "NEXUS currently features 4 main projects: NEXUS itself, Headmaster AI (adaptive learning), Knowledge Graph Engine, and an Automation Suite.",
    "architecture": "Monorepo with Turborepo. Frontend: Astro + React + Three.js. Backend: FastAPI. Database: Supabase + PostgreSQL + PgVector. Infrastructure: Docker + Nginx.",
    "future": "Roadmap: v1.1 better RAG, v1.2 research database, v1.5 agent ecosystem, v2.0 WebXR spatial computing, v3.0 autonomous knowledge OS.",
    "skills": "Technical stack: Astro, React, TypeScript, Python, FastAPI, Supabase, PgVector, LLMs, Three.js, GSAP, Framer Motion, Docker.",
    "default": "I'm the NEXUS AI guide. I can explain projects, discuss architecture, navigate the platform, or answer technical questions. What would you like to know?",
}

def generate_response(message: str) -> str:
    """Simple rule-based response generator. Replace with LLM in production."""
    lower = message.lower()
    if any(w in lower for w in ["nexus", "what is", "what's"]):
        return DEMO_KNOWLEDGE["nexus"]
    if any(w in lower for w in ["project", "build", "built"]):
        return DEMO_KNOWLEDGE["projects"]
    if any(w in lower for w in ["architect", "how does", "structure", "stack"]):
        return DEMO_KNOWLEDGE["architecture"]
    if any(w in lower for w in ["future", "roadmap", "plan", "next"]):
        return DEMO_KNOWLEDGE["future"]
    if any(w in lower for w in ["skill", "tech", "language", "tool"]):
        return DEMO_KNOWLEDGE["skills"]
    return DEMO_KNOWLEDGE["default"]

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    AI Assistant chat endpoint.
    In production: integrate with OpenAI / Anthropic / Gemini + PgVector RAG.
    """
    response = generate_response(request.message)
    return ChatResponse(response=response)

@router.get("/capabilities")
def get_capabilities():
    return {
        "capabilities": [
            "Explain projects and architecture",
            "Discuss skills and technologies",
            "Navigate the platform",
            "Answer technical questions",
            "Discuss future vision and roadmap",
        ],
        "powered_by": "FastAPI + (LLM + PgVector in production)",
    }
