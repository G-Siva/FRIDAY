from pydantic import BaseModel

class UserCreate(BaseModel):
    email: str
    password: str

class AgentCreate(BaseModel):
    name: str
    system_prompt: str
