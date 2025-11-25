// controllers/subAdminController.js
require("dotenv").config();
const SubAdmin = require("../models/SubAdmin");
const ProfessionalForm = require("../models/ProfessionalForm");
const { sendSubAdminOTP } = require("../utils/email");


const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
 // ya sendOTP.js
const { sendOTPEmail } = require("../utils/email");

// ------------------------------
// Register SubAdmin
// ------------------------------
exports.registerSubAdmin = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).json({ message: "Username, email & password required" });

    const existingUser = await SubAdmin.findOne({ username });
    if (existingUser) return res.status(400).json({ message: "SubAdmin username exists" });

    const existingEmail = await SubAdmin.findOne({ email });
    if (existingEmail) return res.status(400).json({ message: "SubAdmin email exists" });

    // ✅ Do NOT hash password manually
    const subadmin = await SubAdmin.create({
      username: username.toLowerCase(), // optional lowercase
      email,
      password
    });

    res.status(201).json({
      message: "SubAdmin registered successfully",
      subadmin: {
        id: subadmin._id,
        username: subadmin.username,
        email: subadmin.email,
        role: subadmin.role
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ------------------------------
// Sub-admin Forgot Password
// ------------------------------
exports.subadminForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // ---------------- Highlighted: check for sub-admin ----------------
    const subadmin = await SubAdmin.findOne({ email }); // ✅ SubAdmin model
    if (!subadmin) {
      return res.status(404).json({ message: "Email not found for sub-admin" });
    }
    // -------------------------------------------------------------------

    // Generate OTP (6 digits)
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    subadmin.otp = otp;
    subadmin.otpExpire = Date.now() + 2 * 60 * 1000; // 2 minutes
    await subadmin.save();

    // Send OTP Email
    // ----------------- Updated line -----------------
    const sent = await sendSubAdminOTP(email, otp); // ✅ correct function
    // ------------------------------------------------

    if (!sent) {
      return res.status(500).json({ message: "Failed to send OTP" });
    }

    res.json({ message: "OTP sent to registered sub-admin email" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


// ------------------------------
// Verify OTP
// ------------------------------
exports.subadminVerifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const subadmin = await SubAdmin.findOne({
      email,
      otp,
      otpExpire: { $gt: Date.now() },
    });
    if (!subadmin) return res.status(400).json({ message: "Invalid or expired OTP" });

    subadmin.otp = null;
    subadmin.otpExpire = null;
    await subadmin.save();

    res.json({ message: "OTP verified successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// Reset Password
// ------------------------------
exports.subadminResetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const subadmin = await SubAdmin.findOne({ email });
    if (!subadmin) return res.status(404).json({ message: "Sub-admin not found" });

    const salt = await bcrypt.genSalt(10);
    subadmin.password = await bcrypt.hash(newPassword, salt);
    await subadmin.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// Login SubAdmin
// ------------------------------

exports.loginSubAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: "Username and password required" });

    const subadmin = await SubAdmin.findOne({ username: username.toLowerCase() });
    if (!subadmin)
      return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, subadmin.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    subadmin.isLoggedIn = true;
    await subadmin.save();

    const token = jwt.sign(
      { id: subadmin._id, role: subadmin.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, { httpOnly: true, maxAge: 24*60*60*1000, sameSite: "lax" });
    res.json({
      message: "Login successful",
      token,
      subadmin: {
        id: subadmin._id,
        username: subadmin.username,
        email: subadmin.email,
        role: subadmin.role
      }
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ------------------------------
// Get ProfessionalForm Data (Read-only)
// ------------------------------
exports.getForms = async (req, res) => {
  try {
    if (!req.subadmin) return res.status(403).json({ message: "Forbidden" });

    const forms = await ProfessionalForm.find().sort({ createdAt: -1 });
    res.json({ total: forms.length, data: forms });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
