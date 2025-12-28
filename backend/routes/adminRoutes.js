const router = require("express").Router();
const Chat = require("../models/Chat");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/stats", protect, adminOnly, async (req, res) => {
  const totalChats = await Chat.countDocuments();
  const recentChats = await Chat.find().sort({ createdAt: -1 }).limit(5);
  res.json({ totalChats, recentChats });
});

module.exports = router;
