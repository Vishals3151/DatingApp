const mongoose = require("mongoose");

const geneticTraitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  traitType: {
    type: String,
    enum: ["BloodGroup", "Rh", "HLA"],
    required: true,
  },
  traitValue: { type: String, required: true },
  verified: { type: Boolean, default: false },
  recordedOn: { type: Date, default: Date.now },
});

module.exports = mongoose.model("GeneticTrait", geneticTraitSchema);
