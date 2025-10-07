const Preferences = require("../models/Preferences");

exports.getPreferences = async (req, res) => {
  try {
    const prefs = await Preferences.findOne({ userId: req.params.userId });
    if (!prefs)
      return res.status(404).json({ message: "Preferences not found" });
    res.json(prefs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePreferences = async (req, res) => {
  try {
    const updated = await Preferences.findOneAndUpdate(
      { userId: req.params.userId },
      req.body,
      { new: true, upsert: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
