from fastapi import APIRouter

from app.llm.groq_client import llm

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


@router.get("/test")
def test_ai():

    response = llm.invoke("Say hello in one sentence.")

    return {
        "response": response.content
    }