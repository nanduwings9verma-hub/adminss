const mongoose = require("mongoose");

const StapsSchema = new mongoose.Schema({
  stepNumber: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, default: "" }, // optional image/icon
  updatedAt: { type: Date, default: Date.now }
});

const Staps = mongoose.models?.Staps || mongoose.model("Staps", StapsSchema);

module.exports = Staps;
