from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import Base, engine

# Import ALL models
from app.api import auth
from app.api import insights
from app.models.user import User
from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.models.followup import FollowUp
from app.models.product import Product
from app.api.ai import router as ai_router
from app.api.auth import router as auth_router
from app.api.hcp import router as hcp_router
from app.api.interaction import router as interaction_router
from app.api.langgraph import router as agent_router
from app.api.langgraph import router as langgraph_router
from app.api.summary import router as summary_router
from app.models.followup import FollowUp
from app.api.followup import router as followup_router
from app.api.report import router as report_router




Base.metadata.create_all(bind=engine)

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://ai-crm-hcp-six.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(hcp_router)
app.include_router(interaction_router)
app.include_router(ai_router)
app.include_router(agent_router)
app.include_router(langgraph_router)
app.include_router(summary_router)
app.include_router(followup_router)
app.include_router(report_router)
app.include_router(insights.router)
app.include_router(auth.router)


@app.get("/")
def home():
    return {"message": "AI CRM Running"}