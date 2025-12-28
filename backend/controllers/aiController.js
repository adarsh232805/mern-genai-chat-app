const axios = require("axios");
const Chat = require("../models/Chat");

exports.chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Call OpenRouter
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "mistralai/mistral-7b-instruct",
        messages: [
          { role: "system", content: "You are a helpful AI assistant." },
          { role: "user", content: message },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "MERN GenAI Project",
        },
      }
    );

    const aiReply = response.data.choices[0].message.content;

    // 🔥 SAVE TO MONGODB
    const chat = await Chat.create({
      userMessage: message,
      aiReply: aiReply,
    });

    res.json({
      success: true,
      reply: aiReply,
      chatId: chat._id,
    });
  } catch (error) {
    console.error(
      "OPENROUTER ERROR:",
      error.response?.data || error.message
    );
    res.status(500).json({ error: "AI response failed" });
  }
};
