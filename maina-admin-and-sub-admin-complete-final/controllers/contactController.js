const ContactForm = require("../models/contactForm");

// CREATE
exports.createContact = async (req, res) => {
  try {
    const newContact = await ContactForm.create(req.body);
    res.status(201).json({ message: "Contact saved", data: newContact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// GET ALL
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await ContactForm.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// GET ONE
exports.getContactById = async (req, res) => {
  try {
    const contact = await ContactForm.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Not found" });

    res.status(200).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// UPDATE
exports.updateContact = async (req, res) => {
  try {
    const updated = await ContactForm.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Not found" });

    res.status(200).json({ message: "Updated", data: updated });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// DELETE
exports.deleteContact = async (req, res) => {
  try {
    const deleted = await ContactForm.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });

    res.status(200).json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
