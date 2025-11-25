const mongoose = require("mongoose");

const IndustrySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  image: { type: String, default: "" }, // optional image/icon
  order: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
});

const Industry = mongoose.models?.Industry || mongoose.model("Industry", IndustrySchema);

module.exports = Industry;
