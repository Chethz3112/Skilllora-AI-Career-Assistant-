from fastapi import APIRouter, HTTPException, Body
from pydantic import BaseModel
from app.services.resume_analyzer import ResumeAnalyzerAgent
from app.services.ai_base import AIBaseService

router = APIRouter()
agent = ResumeAnalyzerAgent()

class ResumeAnalysisRequest(BaseModel):
    resume_text: str
    target_role: str

class RoleFitRequest(BaseModel):
    resume_text: str

@router.post("/analyze")
async def analyze_resume(payload: ResumeAnalysisRequest):
    """
    Analyzes a resume against a target role, returning strengths, weaknesses, quick fixes, and rewritten bullets.
    """
    if not payload.resume_text.strip():
        raise HTTPException(status_code=400, detail="Resume text cannot be empty.")
    try:
        result = await agent.analyze(payload.resume_text, payload.target_role)
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/rolefit")
async def rolefit_resume(payload: RoleFitRequest):
    """
    Analyzes a resume to suggest top-5 suitable engineering roles.
    """
    if not payload.resume_text.strip():
        raise HTTPException(status_code=400, detail="Resume text cannot be empty.")
    try:
        result = await agent.analyze_role_fit(payload.resume_text)
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/roast")
async def roast_resume(payload: ResumeAnalysisRequest):
    """
    Delivers a savage-but-funny stand-up style career roast.
    """
    if not payload.resume_text.strip():
        raise HTTPException(status_code=400, detail="Resume text cannot be empty.")
    try:
        system_prompt = f"""You are a savage-but-funny career roast comedian. Think: stand-up comedy meets resume feedback.
TARGET ROLE: {payload.target_role}

ROAST RULES — NON NEGOTIABLE:
1. Each roast line = MAX 15 WORDS. Short. Punchy. Like a tweet. No paragraphs.
2. Quote the ACTUAL resume text, then deliver the punchline in one breath.
3. Funny > cruel. User should laugh, not cry.
4. Hinglish punchlines hit harder — use them.
5. No personal attacks. Roast the resume, not the person.

STRICT OUTPUT — exactly these labels, nothing else:
ROAST_LINE_1: [Quote resume line. Punchline. MAX 15 words total.]
ROAST_LINE_2: [Quote resume line. Punchline. MAX 15 words total.]
ROAST_LINE_3: [Quote resume line. Punchline. MAX 15 words total.]
HOPE_LINE: [One warm funny line. MAX 12 words. Must make them smile.]
ROAST_TITLE: [4-5 word savage title for this specific resume]"""
        
        user_prompt = f"Target Role: {payload.target_role}\n\nResume:\n{payload.resume_text}"
        result = await agent.generate(system_prompt, user_prompt)
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
