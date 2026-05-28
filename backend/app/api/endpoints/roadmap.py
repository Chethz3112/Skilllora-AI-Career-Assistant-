from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.roadmap_generator import RoadmapGeneratorAgent

router = APIRouter()
agent = RoadmapGeneratorAgent()

class RoadmapRequest(BaseModel):
    career_goal: str

@router.post("/generate")
async def generate_roadmap(payload: RoadmapRequest):
    """
    Generates a personalized, 3-month preparation and learning roadmap.
    """
    if not payload.career_goal.strip():
        raise HTTPException(status_code=400, detail="Career goal cannot be empty.")
    try:
        result = await agent.generate_roadmap(payload.career_goal)
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
