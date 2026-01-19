from fastapi import APIRouter, HTTPException
from app.models import UserCreate
from app.database import users_collection

router = APIRouter(
    prefix="/auth",
    tags=["Auth"]
)

@router.post("/signup")
def signup(user: UserCreate):
    existing = users_collection.find_one({"email": user.email})
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")

    users_collection.insert_one(user.dict())
    return {"message": "User created"}

@router.post("/login")
def login(user: UserCreate):
    existing = users_collection.find_one({
        "email": user.email,
        "password": user.password
    })

    if not existing:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    return {"message": "Login successful"}
