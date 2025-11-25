const nodemailer = require("nodemailer");

// Transporter (Gmail SMTP)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// ----------------------------
// Main Admin Functions
// ----------------------------

// Send OTP Email (generic, main admin forgot password)
exports.sendOTPEmail = async (to, subject, html) => {
  return await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    html
  });
};

// Send Verification Email (for admin registration)
exports.sendVerificationEmail = async (to, link) => {
  const htmlContent = `
    <h2>Email Verification</h2>
    <p>Click the button below to verify your admin account:</p>

    <a href="${link}" 
       style="
         padding: 10px 20px;
         background: #4CAF50;
         color: white;
         text-decoration: none;
         border-radius: 5px;
    ">
      Verify Email
    </a>

    <br><br>
    <p>If button doesn't work, click this link:</p>
    <p>${link}</p>
  `;

  return await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "Verify Your Admin Account",
    html: htmlContent
  });
};

// ----------------------------
// Sub-Admin Functions
// ----------------------------

// Send OTP to SubAdmin (forgot password)
exports.sendSubAdminOTP = async (to, otp) => {
  const html = `<p>Your OTP for SubAdmin password reset is: <b>${otp}</b></p>`;
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject: "SubAdmin OTP Code",
      html
    });
    return true;
  } catch (err) {
    console.error("Error sending sub-admin OTP:", err);
    return false;
  }
};
