from app.llm.groq_client import llm
from app.ai.tools import tools

agent = llm.bind_tools(tools)