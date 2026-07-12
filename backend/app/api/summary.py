from fastapi import APIRouter
from app.llm.groq_client import llm

router = APIRouter(
    prefix="/summary",
    tags=["Summary"]
)

@router.post("/")
def summarize(text: str):
    prompt = f"""
    Summarize this interaction:

    {text}
    """

    response = llm.invoke(prompt)

    return {
        "summary": response.content
    }