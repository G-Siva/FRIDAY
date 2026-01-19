import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-zinc-900 text-white px-10">
      <div className="max-w-6xl mx-auto py-20">
        <h1 className="text-5xl font-bold mb-4">
          Talk to AI. <span className="text-indigo-400">Naturally.</span>
        </h1>

        <p className="text-gray-400 max-w-xl mb-10">
          Voice AI lets you speak naturally and get intelligent responses in real-time.
          Powered by speech recognition and AI reasoning.
        </p>

        <button
          onClick={() => navigate("/voice")}
          className="px-8 py-4 bg-indigo-500 hover:bg-indigo-600 rounded-xl text-lg font-semibold"
        >
          🎤 Start Talking
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <Feature title="Voice Input" desc="Speak naturally without typing." />
          <Feature title="Smart AI" desc="Understands context and intent." />
          <Feature title="Real-time" desc="Fast responses with voice output." />
        </div>
      </div>
    </div>
  );
}

function Feature({ title, desc }) {
  return (
    <div className="bg-zinc-800 p-6 rounded-xl">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{desc}</p>
    </div>
  );
}
