const express = require("express");
const { getResult } = require("../controllers/resultController");
const authMiddleware = require("../utils/authMiddleware");

const router = express.Router();

// GET /api/result
router.get("/", authMiddleware, getResult);

module.exports = router;
