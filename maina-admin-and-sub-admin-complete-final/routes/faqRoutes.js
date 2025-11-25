const express = require("express");
const router = express.Router();
const {
  getFaqs,
  addFaq,
  updateFaq,
  deleteFaq
} = require("../controllers/faqController");

// GET all FAQs
router.get("/", getFaqs);

// POST add new FAQ
router.post("/add", addFaq);

// PUT update FAQ by ID
router.put("/update/:id", updateFaq);

// DELETE FAQ by ID
router.delete("/delete/:id", deleteFaq);

module.exports = router;
