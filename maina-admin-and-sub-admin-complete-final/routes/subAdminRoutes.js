// routes/subAdminRoutes.js
const express = require("express");
const router = express.Router();
const subAdminController = require("../controllers/subAdminController");
// console.log(subAdminController);

const { protectSubAdmin } = require("../middleware/subAdminMiddleware");

// --------------------
// SubAdmin Registration & Login
// --------------------

// Register a new sub-admin
router.post("/register", subAdminController.registerSubAdmin);

// Login sub-admin
router.post("/login", subAdminController.loginSubAdmin);

// --------------------
// Sub-admin Auth Routes
// --------------------

// Forgot password
router.post("/forgot-password", subAdminController.subadminForgotPassword);

// Verify OTP
router.post("/verify-otp", subAdminController.subadminVerifyOTP);

// Reset password
router.post("/reset-password", subAdminController.subadminResetPassword);

// --------------------
// SubAdmin Protected Routes (Read-only forms)
// --------------------

// Get all forms (read-only, sub-admin only)
router.get("/forms", protectSubAdmin, subAdminController.getForms);

module.exports = router;
