const express = require("express");
const { getResult, updateResourceProgress } = require("../controllers/resultController");
const authMiddleware = require("../utils/authMiddleware");

const router = express.Router();

// GET /api/result
router.get("/", authMiddleware, getResult);

// PUT /api/result/progress
router.put("/progress", authMiddleware, updateResourceProgress);

module.exports = router;
