const router = require("express").Router();
const Chat = require("../models/Chat");

// Get all chats (latest first)
router.get("/", async (req, res) => {
  try {
    const chats = await Chat.find().sort({ createdAt: -1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch chat history" });
  }
});

module.exports = router;
