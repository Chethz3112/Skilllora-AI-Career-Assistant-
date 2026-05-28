from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.ats_scorer import ATSScorerAgent

router = APIRouter()
agent = ATSScorerAgent()

class ATSScoreRequest(BaseModel):
    resume_text: str
    target_role: str

class JDMatchRequest(BaseModel):
    jd_text: str
    resume_text: str

@router.post("/score")
async def score_resume(payload: ATSScoreRequest):
    """
    Evaluates formatting, keywords, quantified results, and action verbs to return a structured score.
    """
    if not payload.resume_text.strip():
        raise HTTPException(status_code=400, detail="Resume text cannot be empty.")
    try:
        result = await agent.score_resume(payload.resume_text, payload.target_role)
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/match")
async def match_jd(payload: JDMatchRequest):
    """
    Calculates JD matching alignment score, listing gaps and rewriting original resume bullets.
    """
    if not payload.jd_text.strip() or not payload.resume_text.strip():
        raise HTTPException(status_code=400, detail="JD text and Resume text cannot be empty.")
    try:
        result = await agent.match_jd(payload.jd_text, payload.resume_text)
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
