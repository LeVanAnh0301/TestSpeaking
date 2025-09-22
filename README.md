# 🎤 Speech-to-Text Web App

This project is a full-stack application that allows users to **record their voice** or **upload an audio file** from the browser, then sends it to the backend for **speech-to-text (ASR - Automatic Speech Recognition)** processing using **OpenAI Whisper API**.  

---

## 🚀 Features
- 🎙️ Record voice directly from the browser.  
- 📂 Upload audio files (e.g., `.mp3`, `.wav`, `.m4a`).  
- 🔗 Send the recorded or uploaded audio to the backend.  
- 🧠 Backend processes the audio and returns the **transcribed text**.  
- 💻 Built with **React (Frontend)** and **Flask (Backend)**.  

---

## 📦 Project Structure
```plaintext
speech-to-text-app/
├── backend/
│   ├── app.py              # Flask backend with OpenAI API integration
│   ├── requirements.txt    # Python dependencies
│
├── frontend/
│   ├── public/             # Static files
│   ├── src/
│   │   ├── App.js          # Main React component
│   │   ├── index.js        # React entry point
│   ├── package.json        # Node.js dependencies
│
└── README.md               # Project documentation
