const GeneticTrait = require("../models/GeneticTrait");

exports.addTrait = async (req, res) => {
  try {
    const { userId, traitType, traitValue, verified } = req.body;
    const trait = await GeneticTrait.create({
      userId,
      traitType,
      traitValue,
      verified,
    });
    res.status(201).json(trait);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTraits = async (req, res) => {
  try {
    const traits = await GeneticTrait.find({ userId: req.params.userId });
    res.json(traits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
