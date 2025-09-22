from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import openai
import os

# 🔑 Set OpenAI API key từ biến môi trường
openai.api_key = os.getenv("OPENAI_API_KEY")

app = FastAPI()

# Cho phép frontend React gọi API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Có thể thay thành ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload")
async def upload_audio(file: UploadFile = File(...)):
    """
    Nhận file âm thanh và gửi sang OpenAI Whisper để nhận diện giọng nói
    """
    try:
        # Lưu file tạm
        file_location = f"temp_{file.filename}"
        with open(file_location, "wb") as f:
            f.write(await file.read())

        # Gọi OpenAI Whisper API
        with open(file_location, "rb") as audio_file:
            transcript = openai.Audio.transcriptions.create(
                model="whisper-1",  # Mô hình ASR
                file=audio_file
            )

        # Lấy text
        text_result = transcript["text"]

        return {"status": "success", "text": text_result}

    except Exception as e:
        return {"status": "error", "message": str(e)}
