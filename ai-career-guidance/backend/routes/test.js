const express = require("express");
const { submitInterestTest, submitSkillTest } = require("../controllers/testController");
const authMiddleware = require("../utils/authMiddleware");

const router = express.Router();

// POST /api/test/interest
router.post("/interest", authMiddleware, submitInterestTest);

// POST /api/test/skill
router.post("/skill", authMiddleware, submitSkillTest);

module.exports = router;
