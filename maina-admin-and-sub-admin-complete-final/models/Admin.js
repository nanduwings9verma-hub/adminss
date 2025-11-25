// models/Admin.js

const mongoose = require("mongoose");

const AdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "main-admin" },

  // Email Verification
  isVerified: { type: Boolean, default: false },
  verifyToken: { type: String, default: null },
  verifyExpire: { type: Date, default: null },

  // OTP for Forgot Password
  otp: { type: String, default: null },
  otpExpire: { type: Date, default: null },

  // Login state
  isLoggedIn: { type: Boolean, default: false }

}, { timestamps: true }); // createdAt, updatedAt automatically

module.exports = mongoose.model("Admin", AdminSchema);
