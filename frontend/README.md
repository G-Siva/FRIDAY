# Full-Stack Voice AI Application

This project is a full-stack Voice AI application that allows a user to speak into the system and receive an AI-generated voice response.  
It demonstrates an end-to-end voice pipeline using Speech-to-Text, a Large Language Model, and Text-to-Speech.

---

## 🚀 Features

- User registration
- AI Agent creation with system prompt
- Voice-to-Voice AI interaction
- Speech-to-Text using OpenAI Whisper
- Response generation using OpenAI GPT
- Text-to-Speech audio output
- Full-stack architecture (FastAPI + React)
- Modern UI using React, Vite, and Tailwind CSS v4

---

## 🧠 System Architecture

Frontend (React + Vite + Tailwind CSS)
        |
        |  (audio file)
        v
Backend (FastAPI)
        |
        |-- Speech-to-Text (Whisper)
        |-- LLM Processing (GPT)
        |-- Text-to-Speech (TTS)
        |
        v
Audio Response → Frontend → User

---

## 🔊 Voice Pipeline Flow

1. User records audio in the browser  
2. Audio is sent to the backend as a file  
3. Whisper converts speech to text  
4. GPT processes the text using a system prompt  
5. The AI response is converted back to speech  
6. Audio response is returned and played in the browser  

---

## 🛠️ Tech Stack

### Backend
- Python
- FastAPI
- OpenAI APIs (Whisper, GPT, Text-to-Speech)

### Frontend
- React
- Vite
- Tailwind CSS v4

---

## ▶️ How to Run the Project

### Backend
```bash
cd backend
venv\Scripts\python.exe -m uvicorn app.main:app
