from fastapi import APIRouter
from typing import List, Optional
from pydantic import BaseModel

router = APIRouter()

class ProjectLink(BaseModel):
    github: Optional[str] = None
    live: Optional[str] = None
    demo: Optional[str] = None

class Project(BaseModel):
    id: str
    title: str
    tagline: str
    problem: str
    solution: str
    architecture: str
    technologies: List[str]
    future_expansion: str
    status: str
    year: int
    links: ProjectLink

PROJECTS = [
    Project(
        id="nexus",
        title="NEXUS",
        tagline="The Digital Research Station",
        problem="Portfolios are static artifacts that fail to capture how a developer thinks.",
        solution="A living digital ecosystem — part portfolio, part knowledge OS.",
        architecture="Astro + React frontend, FastAPI backend, Supabase + PgVector for AI-powered RAG.",
        technologies=["Astro", "React", "Three.js", "FastAPI", "Supabase", "PgVector", "GSAP"],
        future_expansion="Agent ecosystem, WebXR layer, Voice interface, Autonomous knowledge updates.",
        status="active",
        year=2026,
        links=ProjectLink(github="https://github.com", live="https://nexus.dev"),
    ),
    Project(
        id="headmaster-ai",
        title="Headmaster AI",
        tagline="Adaptive Learning Intelligence",
        problem="Generic educational tools fail to adapt to individual learners.",
        solution="AI-powered adaptive learning with mastery modeling and personalized content.",
        architecture="FastAPI backend, React frontend, PostgreSQL, LLM integration.",
        technologies=["FastAPI", "React", "PostgreSQL", "LLMs", "Python", "Docker"],
        future_expansion="Voice interaction, Spaced repetition, Multi-subject knowledge graphs.",
        status="active",
        year=2025,
        links=ProjectLink(github="https://github.com"),
    ),
]

@router.get("/", response_model=List[Project])
def list_projects(status: Optional[str] = None):
    if status:
        return [p for p in PROJECTS if p.status == status]
    return PROJECTS

@router.get("/{project_id}", response_model=Project)
def get_project(project_id: str):
    for project in PROJECTS:
        if project.id == project_id:
            return project
    from fastapi import HTTPException
    raise HTTPException(status_code=404, detail="Project not found")
