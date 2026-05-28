import logging
from app.services.ai_base import AIBaseService

logger = logging.getLogger("skillora-ai.roadmap_generator")

class RoadmapGeneratorAgent(AIBaseService):
    def __init__(self):
        super().__init__()

    async def generate_roadmap(self, career_goal: str) -> str:
        """
        Generates a 3-month detailed skill-learning and placement preparation roadmap.
        """
        logger.info(f"Generating career roadmap for goal: {career_goal}")
        
        system_prompt = f"""Tu ek elite career mentor aur senior placement director hai jo Indian engineering students ko placement ke liye roadmap deta hai.
Goal select kiya hai user ne: {career_goal}

STRICT OUTPUT FORMAT — exactly yeh sections, exactly yeh order mein:

# AI CAREER ROADMAP: {career_goal}

### MONTH 1: Foundations & Core Skillset
- **Focus**: [Main learning objective for the month]
- **Skills to Learn**: [Comma-separated skills list]
- **Recommended Projects**:
  - *[Project 1 Title]*: [1-2 line description, tech stack, and what makes it impressive]
- **Certifications**: [Recommended industry certs]
- **Interview Prep**: [Topic focus for mock prep, standard interview questions list]

### MONTH 2: Scale, Containers, and Data
- **Focus**: [Backend/Database/Advanced framework scaling]
- **Skills to Learn**: [Comma-separated skills list]
- **Recommended Projects**:
  - *[Project 2 Title]*: [1-2 line description of a containerized/scalable app]
- **Certifications**: [Recommended industry certs]
- **Interview Prep**: [Topic focus for mock prep]

### MONTH 3: Cloud Pipelines & System Design
- **Focus**: [CI/CD, Cloud deploy, and design patterns]
- **Skills to Learn**: [Comma-separated skills list]
- **Recommended Projects**:
  - *[Project 3 Title]*: [High-impact real-world deployment pipeline]
- **Certifications**: [Recommended industry certs]
- **Interview Prep**: [High-level system design preparation checklist]

## REPLACEMENT STRATEGY & IMMEDIATE TASKS
[1-2 actionable tips on how to prepare resumes and apply for roles immediately]"""

        user_prompt = f"Career Goal: {career_goal}"
        return await self.generate(system_prompt, user_prompt)
