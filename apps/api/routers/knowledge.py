from fastapi import APIRouter
from typing import List, Optional
from pydantic import BaseModel

router = APIRouter()

class KnowledgeNode(BaseModel):
    id: str
    label: str
    category: str
    proficiency: int
    connections: List[str]
    description: str

NODES = [
    KnowledgeNode(id="astro", label="Astro", category="framework", proficiency=90, connections=["react", "typescript", "vite"], description="Static-site + SSR framework for ultra-fast web."),
    KnowledgeNode(id="react", label="React", category="framework", proficiency=95, connections=["astro", "typescript", "framer"], description="UI library for building interactive component trees."),
    KnowledgeNode(id="python", label="Python", category="language", proficiency=90, connections=["fastapi", "ai", "agents"], description="Primary language for AI, automation, and backend."),
    KnowledgeNode(id="fastapi", label="FastAPI", category="framework", proficiency=88, connections=["python", "supabase", "pgvector"], description="High-performance Python API framework."),
    KnowledgeNode(id="supabase", label="Supabase", category="database", proficiency=82, connections=["pgvector", "fastapi"], description="Open-source Firebase alternative with Postgres."),
    KnowledgeNode(id="ai", label="AI / LLMs", category="ai", proficiency=85, connections=["python", "agents", "pgvector"], description="Large language model integration and RAG pipelines."),
    KnowledgeNode(id="agents", label="Agents", category="ai", proficiency=78, connections=["ai", "python"], description="Autonomous AI agents for research and automation."),
    KnowledgeNode(id="threejs", label="Three.js", category="graphics", proficiency=72, connections=["react", "r3f"], description="3D graphics rendering in the browser using WebGL."),
    KnowledgeNode(id="docker", label="Docker", category="infrastructure", proficiency=80, connections=["fastapi", "automation"], description="Containerization for reproducible deployments."),
]

@router.get("/nodes", response_model=List[KnowledgeNode])
def get_nodes(category: Optional[str] = None):
    if category:
        return [n for n in NODES if n.category == category]
    return NODES

@router.get("/nodes/{node_id}", response_model=KnowledgeNode)
def get_node(node_id: str):
    for node in NODES:
        if node.id == node_id:
            return node
    from fastapi import HTTPException
    raise HTTPException(status_code=404, detail="Node not found")

@router.get("/nodes/{node_id}/connections", response_model=List[KnowledgeNode])
def get_node_connections(node_id: str):
    node = next((n for n in NODES if n.id == node_id), None)
    if not node:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Node not found")
    return [n for n in NODES if n.id in node.connections]
