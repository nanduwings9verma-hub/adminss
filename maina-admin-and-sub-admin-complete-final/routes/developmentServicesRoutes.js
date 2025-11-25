const express = require("express");
const router = express.Router();
const {
  getServices,
  addService,
  updateService,
  deleteService
} = require("../controllers/developmentServicesController");

// GET all services
router.get("/", getServices);

// POST new service
router.post("/add", addService);

// PUT update service by ID
router.put("/update/:id", updateService);

// DELETE service by ID
router.delete("/delete/:id", deleteService);

module.exports = router;
