from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.agent import router as agent_router
from app.voice import router as voice_router
from app.auth import router as auth_router

app = FastAPI()

#Fixing CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(agent_router)
app.include_router(voice_router)
