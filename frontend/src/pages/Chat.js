import React, { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/chat",
        { message }
      );

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: res.data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "AI failed to respond." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`max-w-2xl px-4 py-3 rounded-lg ${
              msg.role === "user"
                ? "ml-auto bg-black text-white"
                : "bg-white border"
            }`}
          >
            <ReactMarkdown>{msg.text}</ReactMarkdown>
          </div>
        ))}

        {loading && (
          <div className="text-gray-400 italic">AI is typing...</div>
        )}
      </div>

      <div className="border-t bg-white p-4 flex gap-3">
        <input
          className="flex-1 border rounded px-4 py-2 focus:outline-none"
          placeholder="Send a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          onClick={sendMessage}
          className="bg-black text-white px-5 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;
