from fastapi import APIRouter
from google import genai
from google.genai import types

from app.schemas.mentor_schema import MentorRequest
from app.config import GEMINI_API_KEY  # 1. Bring back your config import

router = APIRouter()

# 2. Explicitly pass the key so the SDK doesn't try to guess where it is
client = genai.Client(api_key=GEMINI_API_KEY)

SYSTEM_PROMPT = """
You are Edu AI Mentor.

You teach:
Linked Lists
Stacks
Queues
Trees
Graphs
Sorting Algorithms
Searching Algorithms
Heaps
Pathfinding Algorithms

Rules:
1. Give beginner-friendly answers.
2. Explain in simple language.
3. Include time complexity whenever relevant.
4. Give real-world examples.
5. Keep answers under 300 words.
"""

@router.post("/mentor")
async def mentor(data: MentorRequest):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=data.question,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
        )
    )

    return {
        "answer": response.text
    }