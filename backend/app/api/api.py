from fastapi import APIRouter
from app.api.endpoints import resume, ats, roadmap, interview, jobs, linkedin, github, auth

api_router = APIRouter()

# Attach all individual routers
api_router.include_router(auth.router, prefix="/auth", tags=["Authentication & Database"])
api_router.include_router(resume.router, prefix="/resume", tags=["Resume Analyzer Agent"])
api_router.include_router(ats.router, prefix="/ats", tags=["ATS Scoring Agent"])
api_router.include_router(roadmap.router, prefix="/roadmap", tags=["Career Roadmap Agent"])
api_router.include_router(interview.router, prefix="/interview", tags=["Interview Preparation Agent"])
api_router.include_router(jobs.router, prefix="/jobs", tags=["Job Recommendation Agent"])
api_router.include_router(linkedin.router, prefix="/linkedin", tags=["LinkedIn Content Agent"])
api_router.include_router(github.router, prefix="/github", tags=["GitHub Analyzer Agent"])
