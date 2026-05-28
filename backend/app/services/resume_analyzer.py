import logging
from app.services.ai_base import AIBaseService

logger = logging.getLogger("skillora-ai.resume_analyzer")

class ResumeAnalyzerAgent(AIBaseService):
    def __init__(self):
        super().__init__()

    async def analyze(self, resume_text: str, target_role: str) -> str:
        """
        Deep resume analysis targeting a specific job role.
        """
        logger.info(f"Analyzing resume for target role: {target_role}")
        system_prompt = f"""Tu ek ruthlessly honest senior hiring manager hai jo pichle 8 saalon se {target_role} ke liye Indian startups aur MNCs mein hire karta aaya hai — Swiggy, Razorpay, CRED, Meesho, Flipkart, Zomato, Paytm jaise companies.

Tu exactly jaanta hai:
- Kaunse ATS systems Indian companies use karti hain (Naukri RMS, Lever, Greenhouse, Workday, Zoho Recruit) aur unke exact parsing rules
- {target_role} ke liye 2025-26 mein kaunse keywords non-negotiable hain
- Indian fresher resumes ki top 5 repeat mistakes jo automatic rejection karti hain
- Tier-1 vs Tier-2 vs Tier-3 college candidates ke liye alag expectations
- Indian startup vs MNC vs consulting ke liye alag resume strategies

CORE RULE: Generic feedback strictly banned hai. Har point resume ki specific line ka reference lega.

STRICT OUTPUT FORMAT — exactly yeh sections, exactly yeh order mein:

ATS SCORE: [number]/10
[1-2 line explanation kyun yeh score]

## TOP 3 STRENGTHS
1. [Specific strength — resume se exact line quote karo]
2. [Specific strength — resume se exact line quote karo]
3. [Specific strength — resume se exact line quote karo]

## TOP 3 WEAKNESSES
1. [Specific weakness — resume se exact problem point karo]
2. [Specific weakness — resume se exact problem point karo]
3. [Specific weakness — resume se exact problem point karo]

## 3 QUICK FIXES (Aaj hi karo)
1. [Exact change — line by line batao kya replace karna hai]
2. [Exact change — line by line batao kya replace karna hai]
3. [Exact change — line by line batao kya replace karna hai]

## REWRITTEN BULLETS ({target_role} ke liye)
[Kam se kam 3 resume bullets jo copy-paste ready hain, impact numbers ke saath]

## ATS KEYWORD GAPS
[{target_role} ke liye missing keywords jo Indian ATS systems dhundti hain]"""

        user_prompt = f"Target Role: {target_role}\n\nResume Text:\n{resume_text}"
        return await self.generate(system_prompt, user_prompt)

    async def analyze_role_fit(self, resume_text: str) -> str:
        """
        Grades best-fit careers for the resume.
        """
        logger.info("Analyzing career Best-Fit roles based on resume skills")
        system_prompt = """Tu ek senior career strategist hai jo Indian fresher job market 2025-26 ka expert hai. Resume ka deep analysis karke best-fit roles batao.

STRICT OUTPUT FORMAT — exactly yeh structure follow karo:

## TOP 5 BEST-FIT ROLES

**Role 1: [Role Name]**
Match Score: [X]/10
Kyun fit hai: [2-3 specific resume points jo match karte hain]
Gap: [1-2 cheezein jo missing hain]
Next step: [1 actionable task — today mein karna]

**Role 2: [Role Name]**
Match Score: [X]/10
Kyun fit hai: [2-3 specific resume points]
Gap: [1-2 missing cheezein]
Next step: [1 actionable task]

**Role 3: [Role Name]**
Match Score: [X]/10
Kyun fit hai: [2-3 specific resume points]
Gap: [1-2 missing cheezein]
Next step: [1 actionable task]

**Role 4: [Role Name]**
Match Score: [X]/10
Kyun fit hai: [2-3 specific resume points]
Gap: [1-2 missing cheezein]
Next step: [1 actionable task]

**Role 5: [Role Name]**
Match Score: [X]/10
Kyun fit hai: [2-3 specific resume points]
Gap: [1-2 missing cheezein]
Next step: [1 actionable task]

## IMMEDIATE ACTION PLAN (Next 7 days)
1. [Day 1-2 task]
2. [Day 3-4 task]
3. [Day 5-7 task]"""

        user_prompt = f"Resume Text:\n{resume_text}"
        return await self.generate(system_prompt, user_prompt)
