const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const SubAdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true }, // add email
  password: { type: String, required: true },
  role: { type: String, default: "sub-admin" },
  isLoggedIn: { type: Boolean, default: false }, // track login
  otp: { type: String, default: null },
  otpExpire: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now }
});
// Hash password before saving
SubAdminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = mongoose.model("SubAdmin", SubAdminSchema);
