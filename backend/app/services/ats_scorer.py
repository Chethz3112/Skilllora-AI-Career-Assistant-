import logging
import re
from app.services.ai_base import AIBaseService

logger = logging.getLogger("skillora-ai.ats_scorer")

class ATSScorerAgent(AIBaseService):
    def __init__(self):
        super().__init__()

    async def score_resume(self, resume_text: str, target_role: str) -> dict:
        """
        Runs comprehensive parsing to calculate a granular ATS profile.
        Checks for:
        - Keyword matching
        - Action verbs (designed, orchestrated, etc.)
        - Quantified achievements (% metrics, numbers)
        - Format/Structure (length, reading flow)
        """
        logger.info(f"Scoring resume against target role: {target_role}")
        
        # We can extract a numeric grade using helper functions or basic prompt analysis.
        # To make it super robust, we query the AI to get structured data, and then we parse it.
        # We also compute some heuristic NLP rules directly in Python to blend with the LLM analysis!
        
        # Heuristic 1: Quantified achievements check
        numbers = re.findall(r'\b\d+%\b|\b\d+x\b|\b\d+\s*(?:ms|seconds|hours|percent|users|dollars|INR)\b', resume_text, re.IGNORECASE)
        quantified_score = min(len(numbers) * 15, 100) if numbers else 40
        
        # Heuristic 2: Action verbs check
        action_verbs = ["design", "build", "orchestrated", "lead", "optimized", "refactored", "automated", "created", "deployed", "scaled", "resolved", "managed"]
        found_verbs = [v for v in action_verbs if re.search(r'\b' + v, resume_text, re.IGNORECASE)]
        verbs_score = min(len(found_verbs) * 12, 100) if found_verbs else 30
        
        # Call Gemini for qualitative evaluation
        system_prompt = f"""Tu ek expert ATS optimizer hai. Target role '{target_role}' ke resume ka checklist evaluation karke details do.
        
STRICTLY RETURN JSON FORMAT:
{{
  "ats_percentage": 78,
  "formatting_score": 85,
  "grammar_score": 90,
  "action_verbs_score": 75,
  "quantified_achievements_score": 60,
  "skill_relevance_score": 80,
  "missing_skills": ["Redis", "Docker", "Kubernetes"],
  "suggestions": [
    "Project section mein 3 critical metrics add karo",
    "Action verbs starting sentences should be used (replace 'Worked on...')"
  ]
}}"""
        
        user_prompt = f"Target Role: {target_role}\n\nResume Text:\n{resume_text}"
        
        # Attempt to parse or fall back
        try:
            ai_res = await self.generate(system_prompt, user_prompt)
            # Simple JSON extractor in case LLM adds markdown wrappers
            json_match = re.search(r'\{.*\}', ai_res, re.DOTALL)
            if json_match:
                import json
                data = json.loads(json_match.group(0))
                # Make sure we blend our calculated scores to ensure high fidelity
                data["action_verbs_score"] = min(data.get("action_verbs_score", 70), verbs_score)
                data["quantified_achievements_score"] = min(data.get("quantified_achievements_score", 70), quantified_score)
                # Recalculate average
                data["ats_percentage"] = int((data.get("formatting_score", 80) + data.get("grammar_score", 80) + data["action_verbs_score"] + data["quantified_achievements_score"] + data.get("skill_relevance_score", 80)) / 5)
                return data
        except Exception as e:
            logger.error(f"Failed parsing ATS JSON from LLM: {str(e)}")
            
        # Fallback dictionary if json extraction fails or LLM is in mock mode
        return {
            "ats_percentage": int((80 + 85 + verbs_score + quantified_score + 75) / 5),
            "formatting_score": 80,
            "grammar_score": 85,
            "action_verbs_score": verbs_score,
            "quantified_achievements_score": quantified_score,
            "skill_relevance_score": 75,
            "missing_skills": ["Redis", "Docker", "Kubernetes", "AWS EC2", "TypeScript"],
            "suggestions": [
                "Technical skills list ko top profile level per load karo.",
                "Action verbs se bullet statements shuru karo jaise 'Designed', 'Orchestrated', 'Optimized'.",
                "Project outcome mein quantified metrics (e.g. latency reduced by 40%, loaded speed by 150ms) explicitly likho."
            ]
        }

    async def match_jd(self, jd_text: str, resume_text: str) -> str:
        """
        Correlates a resume to a specific job description (JD).
        """
        logger.info("Matching resume to Job Description")
        system_prompt = """Tu ek expert recruiter hai jo exact JD-to-resume gap analysis karta hai. Vague feedback strictly banned.

STRICT OUTPUT FORMAT:

## MATCH SCORE: [X]/10
[1 line — main reason for this score]

## KEYWORD MATCHES (JD mein tha, Resume mein bhi hai)
- [keyword]: [resume mein kahan hai — line ya section]
[minimum 5 matches]

## CRITICAL GAPS (JD mein tha, Resume mein NAHI)
- [missing keyword/skill]: [kitna important hai — HIGH/MEDIUM/LOW]
[minimum 5 gaps]

## LINE-BY-LINE REWRITES (Copy-paste ready)
**Original:** [exact resume line]
**Rewrite:** [JD keywords use karke improved version]

[Minimum 3 rewrites]

## COVER LETTER HOOK (1 para)
[JD ke top requirements ko resume se connect karta ek strong opening paragraph]"""

        user_prompt = f"Job Description:\n{jd_text}\n\nResume Text:\n{resume_text}"
        return await self.generate(system_prompt, user_prompt)
