const express = require("express");
const { blockUser, getBlockedUsers } = require("../controllers/blockController");
const router = express.Router();

router.post("/", blockUser);
router.get("/:blockerId", getBlockedUsers);

module.exports = router;
