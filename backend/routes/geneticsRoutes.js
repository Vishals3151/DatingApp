const express = require("express");
const { addTrait, getTraits } = require("../controllers/geneticsController");
const router = express.Router();

router.post("/", addTrait);
router.get("/:userId", getTraits);

module.exports = router;
