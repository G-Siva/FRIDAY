from fastapi import APIRouter, UploadFile, File, Form
from openai import OpenAI
import os
import tempfile
from bson import ObjectId
from app.database import agents_collection

router = APIRouter(prefix="/voice", tags=["Voice"])

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))  # Key needs to be a billing thing deal with it later

@router.post("/talk")
async def talk_to_agent(
    audio: UploadFile = File(...),
    agent_id: str = Form(...)
):
    # 1. Fetching agent prompt
    agent = agents_collection.find_one({"_id": ObjectId(agent_id)})
    system_prompt = agent["system_prompt"] if agent else "You are a helpful AI assistant."

    # 2. Saving uploaded audio
    with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as temp:
        temp.write(await audio.read())
        audio_path = temp.name

    # 3. Speech to Text (Whisper)
    with open(audio_path, "rb") as audio_file:
        transcript = client.audio.transcriptions.create(
            model="whisper-1",
            file=audio_file
        )

    user_text = transcript.text

    # 4. LLM response
    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_text}
        ]
    )

    ai_text = response.choices[0].message.content

    # 5. Text to Speech
    speech = client.audio.speech.create(
        model="gpt-4o-mini-tts",
        voice="alloy",
        input=ai_text
    )

    return {
        "user_text": user_text,
        "ai_text": ai_text,
        "audio": speech.read().hex()
    }
