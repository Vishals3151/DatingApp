const express = require("express");
const { getPreferences, updatePreferences } = require("../controllers/preferenceController");
const router = express.Router();

router.get("/:userId", getPreferences);
router.put("/:userId", updatePreferences);

module.exports = router;
