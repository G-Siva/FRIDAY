from fastapi import APIRouter
from app.models import AgentCreate
from app.database import agents_collection
from bson import ObjectId

router = APIRouter(
    prefix="/agent",
    tags=["Agent"]
)

@router.post("/")            #Creating agent with post method
def create_agent(agent: AgentCreate):
    agent_dict = agent.dict()

    result = agents_collection.insert_one(agent_dict)

    return {
        "id": str(result.inserted_id),
        "name": agent_dict["name"],
        "system_prompt": agent_dict["system_prompt"]  #storing in agents_collection
    }

@router.get("/")
def get_agents():
    agents = []
    for agent in agents_collection.find():
        agents.append({
            "id": str(agent["_id"]),
            "name": agent["name"],
            "system_prompt": agent["system_prompt"]
        })
    return agents
