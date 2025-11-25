const express = require("express");
const router = express.Router();
const {
  getStaps,
  addStap,
  updateStap,
  deleteStap
} = require("../controllers/stapsController");

// GET all steps
router.get("/", getStaps);

// POST new step
router.post("/add", addStap);

// PUT update step by ID
router.put("/update/:id", updateStap);

// DELETE step by ID
router.delete("/delete/:id", deleteStap);

module.exports = router;
