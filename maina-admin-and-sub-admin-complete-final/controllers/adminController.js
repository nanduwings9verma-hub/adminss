// controllers/adminController.js

const Admin = require("../models/Admin");
const ProfessionalForm = require("../models/ProfessionalForm");
const { sendVerificationEmail, sendOTPEmail } = require("../utils/email"); // fixed import
const sendOTP = require("../utils/sendOTP");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
require("dotenv").config();



// ------------------------------
// 1️⃣ Register Main Admin
// ------------------------------
exports.registerAdmin = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Delete existing main admin (optional)
    const existingAdmin = await Admin.findOne({ role: "main-admin" });
    if (existingAdmin) {
      await Admin.findByIdAndDelete(existingAdmin._id);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create verification token
    const verifyToken = crypto.randomBytes(32).toString("hex");
    const verifyExpire = Date.now() + 15 * 60 * 1000; // 15 minutes

    // Create new admin
    const admin = await Admin.create({
      username,
      email,
      password: hashedPassword,
      role: "main-admin",
      verifyToken,
      verifyExpire,
      isVerified: false,
    });

    // Verification Link
    const verifyURL = `http://localhost:5000/api/admin/verify-email/${verifyToken}`;

    // Email HTML content
    const htmlMessage = `
      <h2>Email Verification</h2>
      <p>Please verify your email by clicking the button below:</p>
      <a href="${verifyURL}" 
         style="padding:12px 25px; background:#4CAF50; color:white; 
         text-decoration:none; border-radius:8px; font-size:16px;">
         VERIFY EMAIL
      </a>
      <p>This link will expire in <b>15 minutes</b>.</p>
    `;

    // Send email
    await sendOTPEmail(email, "Verify Your Email", htmlMessage);

    res.status(201).json({
      message: "Admin registered. Verification email sent.",
      emailSentTo: email
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// Email Verification
// ------------------------------
exports.verifyEmail = async (req, res) => {
  try {
    const token = req.params.token;

    const admin = await Admin.findOne({
      verifyToken: token,
      verifyExpire: { $gt: Date.now() }
    });

    if (!admin) {
      return res.status(400).send("<h3>Invalid or Expired Verification Link</h3>");
    }

    admin.isVerified = true;
    admin.verifyToken = null;
    admin.verifyExpire = null;

    await admin.save();

    res.send(`
      <h2>Email Verified Successfully!</h2>
      <p>You can now login to your admin panel.</p>
    `);

  } catch (err) {
    res.status(500).send(err.message);
  }
};

// ------------------------------
// 2️⃣ Login Main Admin
// ------------------------------
exports.loginAdmin = async (req, res) => {
  try {
    const { email, username, password } = req.body;

    if ((!email && !username) || !password)
      return res.status(400).json({ message: "Email/Username and password required" });

    // Login by email if provided, else username
    const query = email ? { email, role: "main-admin" } : { username, role: "main-admin" };
    const admin = await Admin.findOne(query);

    if (!admin) return res.status(400).json({ message: "Invalid credentials" });
    if (!admin.isVerified) return res.status(400).json({ message: "Please verify your email first" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    admin.isLoggedIn = true;
    await admin.save();

    const token = jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.cookie("token", token, { httpOnly:true, maxAge:24*60*60*1000, sameSite:"lax" });

    res.json({ message:"Login successful", token, admin: { id: admin._id, email: admin.email, role: admin.role, isLoggedIn: admin.isLoggedIn }});

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
// ------------------------------
// 3️⃣ Logout Main Admin
// ------------------------------
exports.logoutAdmin = async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.status(400).json({ message: "Already logged out" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);
    if (admin) {
      admin.isLoggedIn = false;
      await admin.save();
    }

    res.clearCookie("token");
    res.json({ message: "Logged out" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 4️⃣ Get All Forms (Admin Only)
// ------------------------------
exports.getForms = async (req, res) => {
  try {
    if (!req.admin || req.admin.role !== "main-admin")
      return res.status(403).json({ message: "Forbidden" });

    const forms = await ProfessionalForm.find().sort({ createdAt: -1 });
    res.json({ total: forms.length, data: forms });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 5️⃣ Delete Form (Admin Only)
// ------------------------------
exports.deleteForm = async (req, res) => {
  try {
    if (!req.admin || req.admin.role !== "main-admin")
      return res.status(403).json({ message: "Forbidden" });

    const deleted = await ProfessionalForm.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Form not found" });

    res.json({ message: "Form deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 6️⃣ Forgot Password (OTP)
// ------------------------------
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ message: "Email not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    admin.otp = otp;
    admin.otpExpire = Date.now() + 2 * 60 * 1000; //2 minutes
    await admin.save();

    const sent = await sendOTP(email, otp);
    if (!sent) return res.status(500).json({ message: "Failed to send OTP" });

    res.json({ message: "OTP sent to email" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 7️⃣ Verify OTP
// ------------------------------
exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const admin = await Admin.findOne({
      email,
      otp,
      otpExpire: { $gt: Date.now() }
    });

    if (!admin) return res.status(400).json({ message: "Invalid or expired OTP" });

    admin.otp = null;
    admin.otpExpire = null;
    await admin.save();

    res.json({ message: "OTP verified successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 8️⃣ Reset Password
// ------------------------------
exports.resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ message: "User not found" });

    const salt = await bcrypt.genSalt(10);
    admin.password = await bcrypt.hash(newPassword, salt);

    await admin.save();

    res.json({ message: "Password reset successful" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
