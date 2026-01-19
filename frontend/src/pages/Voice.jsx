import { useState } from "react";
import { sendAudio } from "../api";

export default function Voice() {
  const [recording, setRecording] = useState(false);
  const [recorder, setRecorder] = useState(null);
  const [agentId, setAgentId] = useState(0);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    const chunks = [];

    mediaRecorder.ondataavailable = (e) => chunks.push(e.data);

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(chunks, { type: "audio/wav" });
      const result = await sendAudio(audioBlob, agentId);

      const bytes = Uint8Array.from(
        result.audio.match(/.{1,2}/g).map(b => parseInt(b, 16))
      );

      const audioUrl = URL.createObjectURL(new Blob([bytes]));
      new Audio(audioUrl).play();
    };

    mediaRecorder.start();
    setRecorder(mediaRecorder);
    setRecording(true);
  };

  const stopRecording = () => {
    recorder.stop();
    setRecording(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center">
      <div className="bg-zinc-800 p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-white mb-6">
          Voice AI Assistant
        </h1>

        <select
          value={agentId}
          onChange={(e) => setAgentId(Number(e.target.value))}
          className="w-full mb-4 p-2 rounded bg-zinc-700 text-white"
        >
          <option value={0}>Friendly Assistant</option>
          <option value={1}>Strict Assistant</option>
        </select>

        {!recording ? (
          <button
            onClick={startRecording}
            className="w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-black font-semibold transition"
          >
            Start Recording
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition"
          >
            Stop Recording
          </button>
        )}

        <p className="text-gray-400 text-sm mt-4">
          Speak clearly after pressing start
        </p>
      </div>
    </div>
  );
}
