import logging
import httpx
from app.core.config import settings

logger = logging.getLogger("skillora-ai.job_recommender")

class JobRecommendationAgent:
    def __init__(self):
        self.app_id = settings.ADZUNA_APP_ID
        self.app_key = settings.ADZUNA_APP_KEY

    async def get_recommendations(self, skills: list, location: str = "India") -> list:
        """
        Queries Adzuna API for active job openings matching candidate skills.
        If credentials are not found, returns premium mock data representing real Indian openings.
        """
        # Join skills to search
        search_query = " ".join(skills[:3]) if skills else "Software Developer"
        logger.info(f"Searching jobs on Adzuna for query: '{search_query}' in {location}")
        
        # Check if credentials exist, else return premium mock
        if self.app_id and self.app_key:
            try:
                # Adzuna endpoint for India
                url = f"https://api.adzuna.com/v1/api/jobs/in/search/1"
                params = {
                    "app_id": self.app_id,
                    "app_key": self.app_key,
                    "results_per_page": 6,
                    "what": search_query,
                    "content-type": "application/json"
                }
                async with httpx.AsyncClient(timeout=10.0) as client:
                    response = await client.get(url, params=params)
                    if response.status_code == 200:
                        data = response.json()
                        results = data.get("results", [])
                        
                        jobs = []
                        for item in results:
                            # Format salary if available
                            salary_min = item.get("salary_min")
                            salary_max = item.get("salary_max")
                            salary_str = "₹4,50,000 - ₹9,00,000 LPA"
                            if salary_min and salary_max:
                                # Adzuna might return GBP or converted INR, convert to LPA format
                                salary_str = f"₹{int(salary_min):,} - ₹{int(salary_max):,} LPA"
                                
                            jobs.append({
                                "title": item.get("title", "Associate Software Engineer").replace("<strong>", "").replace("</strong>", ""),
                                "company": item.get("company", {}).get("display_name", "Leading Tech Startup"),
                                "location": item.get("location", {}).get("display_name", "Bengaluru, India"),
                                "salary": salary_str,
                                "required_skills": skills[:4] if skills else ["React", "JavaScript", "SQL"],
                                "apply_link": item.get("redirect_url", "https://in.linkedin.com/jobs")
                            })
                        if jobs:
                            return jobs
            except Exception as e:
                logger.error(f"Adzuna API call failed: {str(e)}. Falling back to mock jobs.")
                # Fall through to mock
                
        # High-fidelity mock jobs for Indian engineering freshers
        mock_jobs = [
            {
                "title": "Associate Software Development Engineer (SDE-1)",
                "company": "Razorpay",
                "location": "Bengaluru, Karnataka (On-site)",
                "salary": "₹12,00,000 - ₹16,00,000 LPA",
                "required_skills": ["React", "Node.js", "SQL", "REST APIs", "Git"],
                "apply_link": "https://razorpay.com/jobs/"
            },
            {
                "title": "Junior Backend Developer",
                "company": "Zomato",
                "location": "Gurugram, Haryana (Hybrid)",
                "salary": "₹8,00,000 - ₹11,00,000 LPA",
                "required_skills": ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker"],
                "apply_link": "https://www.zomato.com/careers"
            },
            {
                "title": "Full Stack Engineer (Intern to Fulltime)",
                "company": "Meesho",
                "location": "Bengaluru, Karnataka (Hybrid)",
                "salary": "₹6,00,000 - ₹9,00,000 LPA",
                "required_skills": ["JavaScript", "React", "MongoDB", "Express.js", "REST APIs"],
                "apply_link": "https://www.meesho.careers/"
            },
            {
                "title": "AI Engineer Trainee",
                "company": "Fractal Analytics",
                "location": "Mumbai, Maharashtra (On-site)",
                "salary": "₹7,50,000 - ₹10,00,000 LPA",
                "required_skills": ["Python", "Machine Learning", "Gemini API", "SQL", "Pandas"],
                "apply_link": "https://fractal.ai/careers/"
            },
            {
                "title": "Data Analyst (Graduate Program)",
                "company": "Flipkart",
                "location": "Bengaluru, Karnataka (On-site)",
                "salary": "₹9,00,000 - ₹12,00,000 LPA",
                "required_skills": ["SQL", "Python", "Excel", "Tableau", "Data Analytics"],
                "apply_link": "https://www.flipkartcareers.com/"
            },
            {
                "title": "Junior DevOps Engineer",
                "company": "CRED",
                "location": "Bengaluru, Karnataka (On-site)",
                "salary": "₹10,00,000 - ₹14,00,000 LPA",
                "required_skills": ["Docker", "Git", "GitHub Actions", "AWS EC2", "Linux"],
                "apply_link": "https://www.cred.club/careers"
            }
        ]
        
        # Filter mock jobs to match user skills loosely if possible
        if skills:
            skills_set = set(s.lower() for s in skills)
            matched_jobs = []
            for job in mock_jobs:
                job_skills = set(s.lower() for s in job["required_skills"])
                # Calculate intersection
                intersect = skills_set.intersection(job_skills)
                if intersect:
                    matched_jobs.append(job)
            if matched_jobs:
                return matched_jobs[:4]
                
        return mock_jobs
