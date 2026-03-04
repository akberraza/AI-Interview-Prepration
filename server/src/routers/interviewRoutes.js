const express = require("express");
const protect = require("../middleware/authMiddleware.js");
const {generateQuestions, submitInterview}  = require("../controllers/interviewController.js");

const router = express.Router();

router.post("/generate",protect, generateQuestions);
router.post("/submit", protect, submitInterview)

module.exports = router;