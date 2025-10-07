const mongoose = require("mongoose");

const matchRecordSchema = new mongoose.Schema({
  userAId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  userBId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  matchScore: { type: Number },
  matchedOn: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["Pending", "Accepted", "Rejected"],
    default: "Pending",
  },
});

matchRecordSchema.index({ userAId: 1, userBId: 1 }, { unique: true });

module.exports = mongoose.model("MatchRecord", matchRecordSchema);
