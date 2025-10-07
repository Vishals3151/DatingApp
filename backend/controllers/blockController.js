const BlockedUser = require("../models/BlockedUser");

exports.blockUser = async (req, res) => {
  try {
    const { blockerId, blockedId, reason } = req.body;
    if (blockerId === blockedId)
      return res.status(400).json({ message: "Cannot block yourself" });

    const existing = await BlockedUser.findOne({ blockerId, blockedId });
    if (existing) return res.status(400).json({ message: "Already blocked" });

    const block = await BlockedUser.create({ blockerId, blockedId, reason });
    res.status(201).json(block);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBlockedUsers = async (req, res) => {
  try {
    const { blockerId } = req.params;
    const blocked = await BlockedUser.find({ blockerId }).populate("blockedId");
    res.json(blocked);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
