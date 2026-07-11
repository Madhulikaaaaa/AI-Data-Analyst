import { useState } from "react";
import api from "../services/api";

function Chat({ setAnswer }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!question.trim()) {
      alert("Please enter a question.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/ask", {
        question: question,
      });

      // Debug backend response
      console.log("AI RESPONSE:", response.data);

      // Send response to Dashboard
      setAnswer(response.data);

      // clear input after asking
      setQuestion("");

    } catch (err) {
      console.error("AI ERROR:", err);

      if (err.response) {
        console.log("Backend error:", err.response.data);
        alert(err.response.data.detail || "Backend Error");
      } else {
        alert("Cannot connect to backend.");
      }
    }

    setLoading(false);
  };

  return (
    <div className="space-y-4">

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            askAI();
          }
        }}
        placeholder="Ask anything about your dataset..."
        className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-white placeholder:text-slate-400 outline-none focus:border-indigo-500"
      />

      <button
        onClick={askAI}
        disabled={loading}
        className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 py-3 font-semibold transition hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/30 disabled:opacity-50"
      >
        {loading ? "Thinking..." : "Ask AI"}
      </button>

    </div>
  );
}

export default Chat;