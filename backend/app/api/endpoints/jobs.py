from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.job_recommender import JobRecommendationAgent

router = APIRouter()
agent = JobRecommendationAgent()

class JobRecommendRequest(BaseModel):
    skills: list
    location: str = "India"

@router.post("/recommend")
async def recommend_jobs(payload: JobRecommendRequest):
    """
    Fetches active job openings mapped to the candidate's skill set.
    """
    try:
        jobs = await agent.get_recommendations(payload.skills, payload.location)
        return {"success": True, "jobs": jobs}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
