from fastapi import APIRouter
from app.ai.graph import graph

router = APIRouter(
    prefix="/agent",
    tags=["LangGraph Agent"]
)


@router.post("/chat")
def chat(message: str):

    result = graph.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": message
                }
            ]
        }
    )

    return result