const mongoose = require("mongoose");

const ContactFormSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  companyName: { type: String, default: "" },
  consultingArea: { type: String, default: "" },
  message: { type: String, required: true },
  consent: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Fix for OverwriteModelError
module.exports = mongoose.models.ContactForm ||
  mongoose.model("ContactForm", ContactFormSchema);
