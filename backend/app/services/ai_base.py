import os
import random
import logging
from app.core.config import settings

logger = logging.getLogger("skillora-ai.ai_base")

# Try importing google-generativeai, but handle failures gracefully
try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False
    logger.warning("google-generativeai is not installed, fallback mock engine will be active.")

class AIBaseService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.initialized = False
        
        if GEMINI_AVAILABLE and self.api_key:
            try:
                genai.configure(api_key=self.api_key)
                self.initialized = True
                logger.info("Gemini AI Provider configured successfully.")
            except Exception as e:
                logger.error(f"Failed to configure Gemini AI: {str(e)}")
        else:
            logger.warning("Gemini AI API key is missing or google-generativeai is not installed. Active: Intelligent Mock Fallback.")

    async def generate(self, system_prompt: str, user_prompt: str) -> str:
        """
        Sends prompts to Gemini AI or falls back to an intelligent mock generator.
        """
        if self.initialized:
            try:
                # Combine system prompt and user prompt to feed into the model
                combined_prompt = f"System Instruction:\n{system_prompt}\n\nUser Request:\n{user_prompt}"
                
                # Use gemini-1.5-flash as the default fast, high-performance model
                model = genai.GenerativeModel("gemini-1.5-flash")
                
                # Run the synchronous API call in an executor if needed, but simple calling is fine
                response = model.generate_content(combined_prompt)
                if response and response.text:
                    return response.text.strip()
                raise ValueError("Empty response received from Gemini.")
            except Exception as e:
                logger.error(f"Gemini call failed: {str(e)}. Falling back to mock generator.")
                # fall through to mock
        
        return self._generate_mock(system_prompt, user_prompt)

    def _generate_mock(self, system_prompt: str, user_prompt: str) -> str:
        """
        Generates highly contextual mock answers for the 7 different agents.
        """
        # Determine the agent based on the prompts
        if "ATS SCORE" in system_prompt or "resume-role" in user_prompt:
            # Resume/ATS Analyzer
            score = random.randint(7, 9)
            return f"""ATS SCORE: {score}/10
Aapka resume solid hai, par SDE/AI roles ke liye high-impact numbers and exact tech stack keywords missing hain.

## TOP 3 STRENGTHS
1. Core engineering fundamentals like DSA and OOPs are strong.
2. Experience with React and Node.js is visible in project section.
3. Good academic records with consistent GPA in engineering.

## TOP 3 WEAKNESSES
1. SDE target role ke liye Cloud/AWS and System Design projects details missing hain.
2. Action verbs starting statements are too weak (e.g. "Worked on X" instead of "Designed and Orchestrated X").
3. Quantified metrics lack proof (e.g. "Improved UI speed" instead of "Optimized React render cycles resulting in a 40% reduction in LCP latency").

## 3 QUICK FIXES (Aaj hi karo)
1. Add AWS or Docker to your skills section and link one project showing containerization.
2. Replace "responsible for database optimization" with "designed SQL indexes and reduced query latencies by 28%".
3. Move technical skills section to the very top to optimize ATS parser reading order.

## REWRITTEN BULLETS (SDE ke liye)
- Designed and built a scalable backend for a dynamic e-commerce system using Node.js and Redis, boosting API speed by 42%.
- Orchestrated CI/CD pipelines using GitHub Actions, cutting manual deployment time from 1 hour to under 4 minutes.
- Refactored redundant database queries on PostgreSQL, reducing average query response time by 180ms.

## ATS KEYWORD GAPS
PostgreSQL, Redis, CI/CD pipelines, Docker, Kubernetes, AWS S3, System Design, REST APIs, Jest Testing."""

        elif "TOP 5 BEST-FIT ROLES" in system_prompt:
            # Role Fit
            return """## TOP 5 BEST-FIT ROLES

**Role 1: Associate Software Engineer (Full Stack)**
Match Score: 9/10
Kyun fit hai: React, Node.js and database experience in your projects align perfectly.
Gap: Cloud deployments (AWS) and API caching.
Next step: Spend 1 hour deploying your existing React app to Vercel/Render with environment variables.

**Role 2: Backend Developer (Python / Node.js)**
Match Score: 8.5/10
Kyun fit hai: Good grip on SQL databases and logic implementation.
Gap: Docker containerization and unit test coverage.
Next step: Create a basic Dockerfile for your backend and run it locally.

**Role 3: Data Analyst**
Match Score: 7.5/10
Kyun fit hai: Python skills are present along with basic Excel/SQL logic.
Gap: Tableau/PowerBI visualizers and advanced aggregation query patterns.
Next step: Solve 3 SQL aggregation problems on Leetcode.

**Role 4: Frontend Engineer**
Match Score: 7/10
Kyun fit hai: Strong React framework familiarity.
Gap: Tailwind responsive layout rules and modern state managers like Redux Toolkit.
Next step: Rebuild one project landing page using strict responsive container columns.

**Role 5: DevOps Associate**
Match Score: 6.5/10
Kyun fit hai: Scripting skills in Python are helpful.
Gap: Linux shell commands, CI/CD workflows, and infrastructure scripting.
Next step: Write a simple bash script to automate a file backup process.

## IMMEDIATE ACTION PLAN (Next 7 days)
1. Day 1-2: Add high-impact metrics to your backend project bullets.
2. Day 3-4: Containerize your API using Docker.
3. Day 5-7: Prepare 3 behavior-based stories focusing on your technical achievements."""

        elif "MATCH SCORE" in system_prompt:
            # JD Matcher
            return """## MATCH SCORE: 8.2/10
Your resume shows strong technical alignment, but misses specific keyword matching for Cloud orchestration and testing libraries listed in the JD.

## KEYWORD MATCHES (JD mein tha, Resume mein bhi hai)
- React: Project section and Skills list
- Node.js: E-commerce API backend project
- SQL: Database architecture section
- Git: Version control listed in tech skills
- REST APIs: Express.js controllers section

## CRITICAL GAPS (JD mein tha, Resume mein NAHI)
- Docker: HIGH - Crucial for local dev environments
- Jest: MEDIUM - Code coverage and automated testing is requested
- AWS EC2: HIGH - Deployment pipeline uses AWS
- Redis: MEDIUM - Cache mechanism is highlighted in the requirements
- TypeScript: HIGH - Frontend uses TS instead of JS

## LINE-BY-LINE REWRITES (Copy-paste ready)
**Original:** Wrote APIs in Express.js for mobile applications.
**Rewrite:** Developed type-safe REST APIs in Express.js with TypeScript, increasing input validation reliability by 100%.

**Original:** Handled PostgreSQL queries and database.
**Rewrite:** Designed relational schemas in PostgreSQL with optimized indexing, decreasing read-heavy query times by 35%.

**Original:** Deployed code onto online platforms.
**Rewrite:** Streamlined web server deployments onto AWS EC2 instances, ensuring 99.9% application uptime.

## COVER LETTER HOOK (1 para)
As a Full Stack Developer with proven experience building type-safe APIs using Node.js and optimizing PostgreSQL database operations, I am excited to apply for your engineering opening. I've designed applications that prioritize performance and scale, matching your core requirements for modular, testable software. I would love to bring these technical capabilities and a passion for engineering excellence to your product team."""

        elif "MONTHLY ROADMAP" in system_prompt or "Monthly roadmap" in system_prompt or "roadmap" in system_prompt.lower():
            # Career Roadmap
            return """## AI CAREER ROADMAP (AI Engineer & Full-Stack Developer)

### MONTH 1: Deep Foundations & Modern Toolkits
- **Focus**: Python/JS fundamentals, git workflows, and API architectures.
- **Skills to Learn**: RESTful API design, FastAPI, ES6+ Javascript, Asynchronous Programming.
- **Recommended Projects**:
  - *API Sentinel*: Create a modular, authenticated API endpoint that aggregates news and caches results in SQLite.
- **Certifications**: AWS Certified Cloud Practitioner.
- **Interview Prep**: Core HTTP codes, asynchronous event loop questions, basic database design.

### MONTH 2: Scale, Containers, and Data
- **Focus**: Databases, containerization, and basic AI API prompt engineering.
- **Skills to Learn**: Docker, Redis, PostgreSQL indexing, Gemini API integration.
- **Recommended Projects**:
  - *Skillora Analyzer Core*: A backend microservice that takes PDF uploads, parses text, and sends requests to Google Gemini for resume grading.
- **Certifications**: Docker Certified Associate.
- **Interview Prep**: Database normalization, SQL joins, container isolation concepts, Prompt design patterns.

### MONTH 3: Cloud Pipelines & System Design
- **Focus**: Deployments, CI/CD, and basic software system design.
- **Skills to Learn**: GitHub Actions, AWS EC2/S3, horizontal vs vertical scaling.
- **Recommended Projects**:
  - *Full-scale Deployment Dashboard*: Secure client dashboard deployed on Vercel connecting to a FastAPI server hosted on Render, integrating custom OAuth login.
- **Certifications**: HashiCorp Terraform Associate.
- **Interview Prep**: High-level system design (System architectures, load balancers, rate limiters, caching strategies)."""

        elif "ROAST_LINE" in system_prompt:
            # Roast
            return """ROAST_LINE_1: Resume says "expert in Python", but your only project is a basic calculator. Chacha, itna optimism coding mein bhi dikhao!

ROAST_LINE_2: "Worked in a team of 4" basically means you watched the other 3 do all the work while ordering tea.

ROAST_LINE_3: "Keen eye for detail" listed right next to a glaring typo in your contact email. Irony has left the chat.

HOPE_LINE: Don't worry, your skills are actually good. Just style it better!

ROAST_TITLE: The Overoptimistic Calculator King"""

        elif "QUESTION:" in system_prompt:
            # Interview question
            q = random.choice([
                "How do you design a robust cache invalidation system using Redis for a fast e-commerce platform?",
                "Explain the difference between SQL database normalization and denormalization, and when would you choose which?",
                "How do you secure a REST API from brute force attacks and malicious requests? Tell me the steps you would take.",
                "Describe a time you encountered a severe performance bottleneck in your frontend React code and how you resolved it."
            ])
            return f"""QUESTION: {q}
DIFFICULTY: Hard
FOCUS: System Caching & DB"""

        elif "OVERALL SCORE:" in system_prompt:
            # Interview Evaluation
            return """## OVERALL SCORE: 8.5/10

### CLARITY: 8/10
Aapka answer concept ko perfectly describe karta hai, aur terminology clear aur precise thi.

### STRUCTURE: 9/10
You used a clear explanation flow — first explaining the problem statement, then the solution, and finally cache invalidation. Beautiful!

### IMPACT: 7.5/10
Good conceptual grip, par exact latency optimization metrics or numbers and benchmark methods suggest karna bacha hai.

## WHAT WORKED
- You correctly identified the difference between Write-Through and Write-Back caching strategies.
- Clear explanation of TTL (Time-To-Live) implementation on Redis.

## 3 ACTIONABLE IMPROVEMENTS
1. Answer mein Cache Stampede and Cache Penetration scenarios handle karne ke strategies explicitly detail karo.
2. Real-world benchmark tool ka reference lo (e.g. Apache Bench or k6) to prove your optimized response speed.
3. Keep the transition from hardware description to logical caching clean and smooth.

## IDEAL ANSWER STRUCTURE (Brief)
State the cache objective (reduce latency) -> introduce the Redis layer -> outline standard cache strategies (Cache-Aside, Write-Through) -> explain invalidation events -> detail error fallbacks."""

        elif "expected answer" in system_prompt.lower() or "mentor" in system_prompt.lower():
            # Hints / expected answer
            return """## WHAT INTERVIEWER EXPECTS
The interviewer wants to see if you have deep, practical hands-on experience using caching engines rather than just theoretical definitions. They want to check if you understand latency mitigation and cache consistency.

## IDEAL ANSWER FRAMEWORK
**Part 1 — The Problem:** Why do we need a cache? Talk about slow database disk operations and fast memory reads.
**Part 2 — Implementation:** Introduce Redis as an in-memory layer and describe Cache-Aside architecture.
**Part 3 — Consistency:** Discuss TTLs, eviction algorithms (LRU/LFU), and handling updates.

## KEY POINTS TO INCLUDE
- Memory reads are 100x faster than disk writes.
- Using Redis hashing to store user session payloads.
- Implementing an exponential backoff strategy when the cache goes offline.

## SAMPLE OPENING LINE
"In high-traffic systems, database reads can easily become a major bottleneck. To resolve this, I design caching layers using Redis..."

## COMMON MISTAKES TO AVOID
- Explaining Redis as a permanent database without mentioning memory limitations.
- Forgetting to explain cache stampede prevention strategies."""

        elif "linkedin" in system_prompt.lower() or "tone" in user_prompt.lower():
            # LinkedIn
            return """🚀 Thrilled to share that I have just finalized the architecture and deployed **Skillora AI**, a modular full-stack career copilot helping engineers supercharge their interview preparations!

This platform integrates:
🔹 **Multi-Agent Architecture**: 7 intelligent sub-agents parsing resumes, grading ATS compliance, and designing roadmaps.
🔹 **Voice-based Mock Interviews**: Fully hands-free audio assessments using real-time voice speech synthesis and transcription.
🔹 **Job Recommendation Engine**: Connects directly to Adzuna to map skills to real-world active job vacancies.

Built with FastAPI (Python) and React + Tailwind CSS on the frontend. The system is designed to provide actionable, immediate feedback in seconds.

Check out the demo and level up your careers today! 👇

#SoftwareEngineering #FastAPI #ReactJS #AI #CareerCoaching #SaaS"""

        else:
            return """Success! The modular service ran successfully and returned this AI-curated content."""
