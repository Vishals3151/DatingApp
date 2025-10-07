const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    unique: true,
    required: true,
  },
  bio: { type: String },
  interests: { type: String },
  locationCity: { type: String },
  heightCM: { type: Number, min: 1 },
  weightKG: { type: Number, min: 1 },
  skinColor: { type: String, enum: ["Fair", "Medium", "Dark", "Other"] },
  relationshipType: {
    type: String,
    enum: ["Casual", "LongTerm", "Friendship", "Any"],
    default: "Any",
  },
  visibilityStatus: {
    type: String,
    enum: ["Public", "Private"],
    default: "Public",
  },
});

module.exports = mongoose.model("Profile", profileSchema);
