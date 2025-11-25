const mongoose = require("mongoose");

const ServiceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, default: "" }, // optional icon/image
  order: { type: Number, default: 0 }   // order in section
});

const DevelopmentServices = mongoose.models?.DevelopmentServices || mongoose.model("DevelopmentServices", ServiceSchema);

module.exports = DevelopmentServices;
