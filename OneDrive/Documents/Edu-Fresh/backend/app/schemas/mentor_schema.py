from pydantic import BaseModel

class MentorRequest(BaseModel):
    question: str