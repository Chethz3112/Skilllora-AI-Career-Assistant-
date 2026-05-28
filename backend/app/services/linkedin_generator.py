import logging
from app.services.ai_base import AIBaseService

logger = logging.getLogger("skillora-ai.linkedin_generator")

class LinkedInGeneratorAgent(AIBaseService):
    def __init__(self):
        super().__init__()

    async def generate_post(self, post_type: str, details: str, tone: str) -> str:
        """
        Generates an optimized, highly engaging LinkedIn post based on user details and chosen tone.
        """
        logger.info(f"Generating LinkedIn post of type: {post_type}, tone: {tone}")
        
        system_prompt = f"""Tu ek expert personal brand strategist aur LinkedIn copywriter hai jo tech developers ke post ko viral banata hai.
Generate an engaging LinkedIn post about: {post_type}
Preferred Tone: {tone}

STRICT WRITING RULES:
1. First hook statement must be powerful (within 10-15 words) to entice clicking "see more".
2. Use dynamic spacing, emojis, and bullet points to keep readability high.
3. Tone guidelines:
   - Professional: Balanced, strategic, focus on learning and gratitude.
   - Casual: Relatable, friendly, tells a small story of effort, humble.
   - Excited: Energetic, uses words like 'super thrilled', 'absolutely pumped', heavy emojis.
4. Add 3-5 high-relevance hashtags at the end of the post.
5. Provide a copy-paste ready format directly."""

        user_prompt = f"Topic Details: {details}"
        return await self.generate(system_prompt, user_prompt)
