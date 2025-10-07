const mongoose = require("mongoose");

const matchHistorySchema = new mongoose.Schema({
  matchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MatchRecord",
    required: true,
  },
  eventType: {
    type: String,
    enum: ["Viewed", "Accepted", "Rejected"],
    required: true,
  },
  eventTimestamp: { type: Date, default: Date.now },
  notes: { type: String },
});

module.exports = mongoose.model("MatchHistory", matchHistorySchema);
