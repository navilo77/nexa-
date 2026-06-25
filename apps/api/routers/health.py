from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def root():
    return {
        "name": "NEXUS API",
        "version": "1.0.0",
        "status": "operational",
        "description": "Digital Research Station Backend"
    }

@router.get("/health")
def health():
    return {"status": "healthy", "service": "NEXUS API"}
