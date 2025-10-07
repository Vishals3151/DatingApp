const mongoose = require("mongoose");

const preferencesSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    unique: true,
    required: true,
  },
  preferredGender: {
    type: String,
    enum: ["Male", "Female", "Other", "Any"],
    default: "Any",
  },
  preferredBloodGroup: {
    type: String,
    enum: ["A", "B", "AB", "O", "Any"],
    default: "Any",
  },
  minAge: { type: Number, default: 18 },
  maxAge: { type: Number, default: 100 },
  maxDistanceKm: { type: Number, default: 50 },
  acceptUnverifiedGenetics: { type: Boolean, default: false },
});

module.exports = mongoose.model("Preferences", preferencesSchema);
