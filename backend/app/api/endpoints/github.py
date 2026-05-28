from fastapi import APIRouter, HTTPException
from app.services.github_analyzer import GitHubAnalyzerAgent

router = APIRouter()
agent = GitHubAnalyzerAgent()

@router.get("/analyze/{username}")
async def analyze_github_profile(username: str):
    """
    Parses public repositories, contributions, and top programming languages to calculate a Developer Score.
    """
    if not username.strip():
        raise HTTPException(status_code=400, detail="Username cannot be empty.")
    try:
        profile_metrics = await agent.analyze_profile(username)
        return {"success": True, "result": profile_metrics}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
