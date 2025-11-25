const mongoose = require("mongoose");

const SolutionSectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  updatedAt: { type: Date, default: Date.now }
});

const SolutionSection = mongoose.models?.SolutionSection || mongoose.model("SolutionSection", SolutionSectionSchema);

module.exports = SolutionSection;
