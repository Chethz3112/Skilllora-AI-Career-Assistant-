from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.interview_preparer import InterviewPreparerAgent

router = APIRouter()
agent = InterviewPreparerAgent()

class QuestionRequest(BaseModel):
    role: str
    type_name: str
    force_new: bool = False
    count: int = 1

class EvaluateRequest(BaseModel):
    question: str
    answer: str
    role: str
    type_name: str

class TipsRequest(BaseModel):
    question: str
    role: str
    type_name: str

@router.post("/question")
async def get_question(payload: QuestionRequest):
    """
    Generates a role-fit interview question based on selected category and complexity.
    """
    try:
        result = await agent.generate_question(
            role=payload.role,
            type_name=payload.type_name,
            force_new=payload.force_new,
            count=payload.count
        )
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/evaluate")
async def evaluate_answer(payload: EvaluateRequest):
    """
    Evaluates candidate verbal answers, tracking technical details, structural flow, and confidence metrics.
    """
    if not payload.answer.strip():
        raise HTTPException(status_code=400, detail="Answer text cannot be empty.")
    try:
        result = await agent.evaluate_answer(
            question=payload.question,
            answer=payload.answer,
            role=payload.role,
            type_name=payload.type_name
        )
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/tips")
async def get_tips(payload: TipsRequest):
    """
    Fetches the expected answer framework and opening line suggestions.
    """
    try:
        result = await agent.get_tips(
            question=payload.question,
            role=payload.role,
            type_name=payload.type_name
        )
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
