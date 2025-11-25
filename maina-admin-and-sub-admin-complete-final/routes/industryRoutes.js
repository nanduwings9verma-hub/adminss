const express = require("express");
const router = express.Router();
const {
  getIndustries,
  addIndustry,
  updateIndustry,
  deleteIndustry
} = require("../controllers/industryController");

// GET all industries
router.get("/", getIndustries);

// POST add new industry
router.post("/add", addIndustry);

// PUT update industry by ID
router.put("/update/:id", updateIndustry);

// DELETE industry by ID
router.delete("/delete/:id", deleteIndustry);

module.exports = router;
