const Message = require("../models/Message");

exports.sendMessage = async (req, res) => {
  try {
    const { matchId, senderId, receiverId, content } = req.body;
    const msg = await Message.create({ matchId, senderId, receiverId, content });
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const { matchId } = req.params;
    const msgs = await Message.find({ matchId }).sort({ sentAt: 1 });
    res.json(msgs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
