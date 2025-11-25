const express = require("express");
const router = express.Router();

// Controllers
const adminController = require("../controllers/adminController");

// Middleware (main admin only)
const { protectAdmin } = require("../middleware/authMiddleware"); // <-- named export

// --------------------
// Admin Routes
// --------------------

// Register new main admin
router.post("/register", adminController.registerAdmin);

router.get("/verify-email/:token", adminController.verifyEmail);


// Login main admin
router.post("/login", adminController.loginAdmin);

// Logout main admin
router.post("/logout", adminController.logoutAdmin);

router.get("/test-email", async (req, res) => {
  const nodemailer = require("nodemailer");

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,   // <-- tumhara email
        pass: process.env.EMAIL_PASS    // <-- app password
      }
    });

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // yahi par tum same email rakh do
      subject: "Test Email",
      text: "Email working 🎉",
    });

    res.json({ message: "Email sent", info });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Forgot Password → Send OTP
router.post("/forgot-password", adminController.forgotPassword);

// Verify OTP
router.post("/verify-otp", adminController.verifyOTP);

// Reset password after OTP verification
router.post("/reset-password", adminController.resetPassword);

// Get all forms (protected)
router.get("/forms", protectAdmin, adminController.getForms);

// Delete a form by ID (protected)
router.delete("/forms/:id", protectAdmin, adminController.deleteForm);

module.exports = router;
