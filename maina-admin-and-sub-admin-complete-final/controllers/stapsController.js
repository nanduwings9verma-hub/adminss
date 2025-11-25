const Staps = require("../models/Staps");

// Get all steps
const getStaps = async (req, res) => {
  try {
    const staps = await Staps.find().sort({ stepNumber: 1 });
    res.status(200).json(staps);
  } catch (error) {
    console.error("Get Staps Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// Add a new step
const addStap = async (req, res) => {
  try {
    const { stepNumber, title, description, icon } = req.body;
    if (!stepNumber || !title || !description) {
      return res.status(400).json({ message: "Step number, title and description required" });
    }

    const stap = new Staps({ stepNumber, title, description, icon });
    await stap.save();

    res.status(201).json({ message: "Step added successfully", data: stap });
  } catch (error) {
    console.error("Add Stap Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// Update a step by ID
const updateStap = async (req, res) => {
  try {
    const { id } = req.params;
    const { stepNumber, title, description, icon } = req.body;

    const stap = await Staps.findById(id);
    if (!stap) return res.status(404).json({ message: "Step not found" });

    stap.stepNumber = stepNumber !== undefined ? stepNumber : stap.stepNumber;
    stap.title = title || stap.title;
    stap.description = description || stap.description;
    stap.icon = icon || stap.icon;
    stap.updatedAt = Date.now();

    await stap.save();
    res.status(200).json({ message: "Step updated", data: stap });
  } catch (error) {
    console.error("Update Stap Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// Delete a step by ID
const deleteStap = async (req, res) => {
  try {
    const { id } = req.params;
    const stap = await Staps.findByIdAndDelete(id);

    if (!stap) return res.status(404).json({ message: "Step not found" });

    res.status(200).json({ message: "Step deleted successfully", data: stap });
  } catch (error) {
    console.error("Delete Stap Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  getStaps,
  addStap,
  updateStap,
  deleteStap,
};
