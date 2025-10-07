const mongoose = require("mongoose");

const blockedUserSchema = new mongoose.Schema({
  blockerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  blockedId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  blockedOn: { type: Date, default: Date.now },
  reason: { type: String },
});

blockedUserSchema.index({ blockerId: 1, blockedId: 1 }, { unique: true });

module.exports = mongoose.model("BlockedUser", blockedUserSchema);
