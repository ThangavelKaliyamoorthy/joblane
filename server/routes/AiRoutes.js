const express = require("express");
const { analyzeResume, analyzeResumeImage } = require("../controllers/AiControllers");

const router = express.Router();

router.post("/analyze", analyzeResume);
router.post("/analyze-image", analyzeResumeImage);

module.exports = router;
