const express = require("express");
const router = express.Router();
const { getSolutionSection, updateSolutionSection } = require("../controllers/solutionController");

router.get("/", getSolutionSection);
router.post("/update", updateSolutionSection);

module.exports = router;
