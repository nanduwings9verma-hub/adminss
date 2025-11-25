const mongoose = require("mongoose");

const SolutionApproachSchema = new mongoose.Schema({
  subtitle: { type: String, default: "" },
  title: { type: String, default: "" },
  description: { type: String, default: "" },
  image: { type: String, default: "" }, // main image
  backgroundImage: { type: String, default: "" }, // background image
  updatedAt: { type: Date, default: Date.now }
});

const SolutionApproach = mongoose.models?.SolutionApproach || mongoose.model("SolutionApproach", SolutionApproachSchema);
module.exports = SolutionApproach;
