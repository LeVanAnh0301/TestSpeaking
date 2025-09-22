import React, { useState, useRef } from "react";

export default function App() {
  const [recording, setRecording] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  // Start recording
  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    chunksRef.current = [];

    mediaRecorderRef.current.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      const file = new File([blob], "recording.webm", { type: "audio/webm" });
      setAudioFile(file);
    };

    mediaRecorderRef.current.start();
    setRecording(true);
  };

  // Stop recording
  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    if (e.target.files.length > 0) {
      setAudioFile(e.target.files[0]);
    }
  };

  // Send file to backend
  const sendToBackend = async () => {
    if (!audioFile) {
      alert("Please record or upload an audio file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", audioFile);

    try {
      const response = await fetch("http://localhost:8000/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      alert("Backend response: " + JSON.stringify(result));
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Upload failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#d4dbff] text-gray-800 p-6">
      <h1 className="text-2xl font-bold mb-4">Audio Recorder & Uploader</h1>

      {/* Recording controls */}
      {!recording ? (
        <button
          onClick={startRecording}
          className="px-4 py-2 bg-green-600 text-white rounded-lg shadow"
        >
          🎤 Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="px-4 py-2 bg-red-600 text-white rounded-lg shadow"
        >
          ⏹ Stop Recording
        </button>
      )}

      {/* Upload input */}
      <div className="mt-4">
        <input type="file" accept="audio/*" onChange={handleFileUpload} />
      </div>

      {/* Audio preview */}
      {audioFile && (
        <div className="mt-4">
          <p className="text-sm font-medium">Preview:</p>
          <audio controls src={URL.createObjectURL(audioFile)} />
        </div>
      )}

      {/* Send button */}
      <button
        onClick={sendToBackend}
        className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow"
      >
        🚀 Send to Backend
      </button>
    </div>
  );
}
