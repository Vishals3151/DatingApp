const express = require("express");
const { createMatch, getMatchesForUser } = require("../controllers/matchController");
const router = express.Router();

router.post("/", createMatch);
router.get("/:userId", getMatchesForUser);

module.exports = router;
