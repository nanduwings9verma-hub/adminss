const Industry = require("../models/Industry");

// GET all industries
const getIndustries = async (req, res) => {
  try {
    const industries = await Industry.find().sort({ order: 1 });
    res.status(200).json(industries);
  } catch (error) {
    console.error("Get Industries Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// ADD new industry
const addIndustry = async (req, res) => {
  try {
    const { title, description, image, order } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const industry = new Industry({ title, description, image, order });
    await industry.save();

    res.status(201).json({ message: "Industry added successfully", data: industry });
  } catch (error) {
    console.error("Add Industry Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// UPDATE industry by ID
const updateIndustry = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, image, order } = req.body;

    const industry = await Industry.findById(id);
    if (!industry) return res.status(404).json({ message: "Industry not found" });

    industry.title = title || industry.title;
    industry.description = description || industry.description;
    industry.image = image || industry.image;
    industry.order = order !== undefined ? order : industry.order;
    industry.updatedAt = Date.now();

    await industry.save();
    res.status(200).json({ message: "Industry updated successfully", data: industry });
  } catch (error) {
    console.error("Update Industry Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// DELETE industry by ID
const deleteIndustry = async (req, res) => {
  try {
    const { id } = req.params;
    const industry = await Industry.findByIdAndDelete(id);

    if (!industry) return res.status(404).json({ message: "Industry not found" });

    res.status(200).json({ message: "Industry deleted successfully", data: industry });
  } catch (error) {
    console.error("Delete Industry Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  getIndustries,
  addIndustry,
  updateIndustry,
  deleteIndustry
};
