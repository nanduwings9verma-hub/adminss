const express = require("express");
const { getSolutionApproach, updateSolutionApproach } = require("../controllers/solutionApproachController");

const router = express.Router();

// Get Section
router.get("/", getSolutionApproach);

// Update Section
router.post("/update", updateSolutionApproach);

module.exports = router;
