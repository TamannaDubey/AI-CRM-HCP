from langchain_core.tools import tool


@tool
def log_interaction(data: str):
    """Log an HCP interaction."""
    return f"Interaction Logged: {data}"


@tool
def edit_interaction(data: str):
    """Edit an existing interaction."""
    return f"Interaction Updated: {data}"


@tool
def summarize_interaction(data: str):
    """Summarize interaction."""
    return f"Summary: {data}"


@tool
def followup_suggestion(data: str):
    """Generate follow-up."""
    return "Schedule another visit in one week."


@tool
def recommend_product(data: str):
    """Suggest product."""
    return "Recommend CardioPlus."
tools = [
    log_interaction,
    edit_interaction,
    summarize_interaction,
    followup_suggestion,
    recommend_product,
]