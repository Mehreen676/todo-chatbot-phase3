from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
from pydantic import BaseModel
from typing import Optional, List

# Models
class ChatRequest(BaseModel):
    user_id: str
    message: str
    conversation_id: Optional[str] = None

# Routes
@app.get("/")
def home():
    return {"message": "Todo Chatbot API v1.0", "status": "running"}

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/tools")
def get_tools():
    return {
        "tools": [
            {"name": "add_task", "description": "Add new task"},
            {"name": "list_tasks", "description": "List tasks"},
            {"name": "complete_task", "description": "Mark task complete"},
            {"name": "delete_task", "description": "Delete task"},
            {"name": "update_task", "description": "Update task"}
        ]
    }

@app.post("/chat")
async def chat(request: ChatRequest):
    """Process chat message with AI"""
    user_message = request.message.lower()
    
    # Simple AI logic
    if "add" in user_message or "create" in user_message:
        task_name = user_message.replace("add", "").replace("create", "").strip()
        return {
            "response": f"✅ Added task: '{task_name}'",
            "conversation_id": request.conversation_id or "conv_001",
            "tools_used": ["add_task"],
            "result": {"task_id": 1, "status": "created", "title": task_name}
        }
    
    elif "list" in user_message or "show" in user_message:
        return {
            "response": "📋 Here are your tasks:",
            "conversation_id": request.conversation_id or "conv_001",
            "tools_used": ["list_tasks"],
            "tasks": [
                {"id": 1, "title": "Buy groceries", "completed": False},
                {"id": 2, "title": "Call mom", "completed": True}
            ]
        }
    
    else:
        return {
            "response": f"🤖 I can help you manage todos! Try: 'Add task to buy milk' or 'Show my tasks'",
            "conversation_id": request.conversation_id or "conv_001",
            "tools_used": []
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)