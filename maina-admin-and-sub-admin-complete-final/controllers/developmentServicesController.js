const DevelopmentServices = require("../models/DevelopmentServices");

// Get all Laravel services
const getServices = async (req, res) => {
  try {
    const services = await DevelopmentServices.find().sort({ order: 1 });
    res.status(200).json(services);
  } catch (error) {
    console.error("Get Services Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// Add a new service
const addService = async (req, res) => {
  try {
    const { title, description, icon, order } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and Description are required" });
    }

    const service = new DevelopmentServices({ title, description, icon, order });
    await service.save();

    res.status(201).json({ message: "Service added successfully", data: service });
  } catch (error) {
    console.error("Add Service Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// Update a service by ID
const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, icon, order } = req.body;

    const service = await DevelopmentServices.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    service.title = title || service.title;
    service.description = description || service.description;
    service.icon = icon || service.icon;
    service.order = order !== undefined ? order : service.order;

    await service.save();
    res.status(200).json({ message: "Service updated", data: service });
  } catch (error) {
    console.error("Update Service Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// Delete a service by ID
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await DevelopmentServices.findByIdAndDelete(id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json({ message: "Service deleted successfully", data: service });
  } catch (error) {
    console.error("Delete Service Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  getServices,
  addService,
  updateService,
  deleteService
};
