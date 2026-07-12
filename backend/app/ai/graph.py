from langgraph.prebuilt import create_react_agent

from app.ai.agent import agent
from app.ai.tools import tools

graph = create_react_agent(
    agent,
    tools=tools,
)