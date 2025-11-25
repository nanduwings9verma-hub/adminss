require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// Routes
const uploadRoutes = require("./routes/uploadRoutes");
const subAdminRoutes = require("./routes/subAdminRoutes");
const solutionApproachRoute = require("./routes/solutionApproachRoute");
const awardsAccreditationRoute = require("./routes/awardsAccreditationRoute");
const solutionRoutes = require("./routes/solutionRoutes");
const developmentServicesRoutes = require("./routes/developmentServicesRoutes");
const stapsRoutes = require("./routes/stapsRoutes");
const industryRoutes = require("./routes/industryRoutes");
const faqRoutes = require("./routes/faqRoutes");
const contactRoutes = require("./routes/contactRoutes");
const formRoutes = require("./routes/formRoutes");
const adminRoutes = require("./routes/adminRoutes");

const connectDB = require("./config/db");

const app = express();

// Connect MongoDB
connectDB();

// ================================
// 🔥 FIXED MIDDLEWARE ORDER
// ================================
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// Body size limit fix (PayloadTooLargeError)
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use(cookieParser());

// ================================
// 🚀 ROUTES
// ================================
app.use("/api/solution-approach", solutionApproachRoute);
app.use("/api/awards-accreditation", awardsAccreditationRoute);
app.use("/api/solution-section", solutionRoutes);
app.use("/api/development-services", developmentServicesRoutes);
app.use("/api/staps", stapsRoutes);
app.use("/api/industries", industryRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/subadmin", subAdminRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/forms", formRoutes);

// ================================
// 🟢 START SERVER
// ================================
app.listen(5000, () =>
  console.log("🔥 Server running successfully on port 5000")
);
