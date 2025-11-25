const Faq = require("../models/Faq");

// GET all FAQs
const getFaqs = async (req, res) => {
  try {
    const faqs = await Faq.find().sort({ order: 1 });
    res.status(200).json(faqs);
  } catch (error) {
    console.error("Get FAQs Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// ADD new FAQ
const addFaq = async (req, res) => {
  try {
    const { question, answer, order } = req.body;
    if (!question || !answer)
      return res.status(400).json({ message: "Question and answer are required" });

    const faq = new Faq({ question, answer, order });
    await faq.save();

    res.status(201).json({ message: "FAQ added successfully", data: faq });
  } catch (error) {
    console.error("Add FAQ Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// UPDATE FAQ by ID
const updateFaq = async (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer, order } = req.body;

    const faq = await Faq.findById(id);
    if (!faq) return res.status(404).json({ message: "FAQ not found" });

    faq.question = question || faq.question;
    faq.answer = answer || faq.answer;
    faq.order = order !== undefined ? order : faq.order;
    faq.updatedAt = Date.now();

    await faq.save();
    res.status(200).json({ message: "FAQ updated successfully", data: faq });
  } catch (error) {
    console.error("Update FAQ Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// DELETE FAQ by ID
const deleteFaq = async (req, res) => {
  try {
    const { id } = req.params;
    const faq = await Faq.findByIdAndDelete(id);

    if (!faq) return res.status(404).json({ message: "FAQ not found" });

    res.status(200).json({ message: "FAQ deleted successfully", data: faq });
  } catch (error) {
    console.error("Delete FAQ Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  getFaqs,
  addFaq,
  updateFaq,
  deleteFaq
};
