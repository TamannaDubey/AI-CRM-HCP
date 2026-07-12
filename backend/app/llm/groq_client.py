import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv()

print("=" * 50)
print("GROQ_API_KEY:", os.getenv("GROQ_API_KEY"))
print("=" * 50)

llm = ChatGroq(
    model="llama-3.1-8b-instant",
    groq_api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.2
)