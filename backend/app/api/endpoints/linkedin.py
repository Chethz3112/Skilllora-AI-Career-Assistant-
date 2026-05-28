from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.linkedin_generator import LinkedInGeneratorAgent

router = APIRouter()
agent = LinkedInGeneratorAgent()

class LinkedInPostRequest(BaseModel):
    post_type: str
    details: str
    tone: str

@router.post("/generate")
async def generate_post(payload: LinkedInPostRequest):
    """
    Generates a personalized personal branding post.
    """
    if not payload.details.strip():
        raise HTTPException(status_code=400, detail="Details cannot be empty.")
    try:
        result = await agent.generate_post(
            post_type=payload.post_type,
            details=payload.details,
            tone=payload.tone
        )
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
