const SolutionSection = require("../models/SolutionSection");

// Get the section
const getSolutionSection = async (req, res) => {
  try {
    const data = await SolutionSection.findOne({});
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// Update the section
const updateSolutionSection = async (req, res) => {
  try {
    const { title, description, image } = req.body;

    let section = await SolutionSection.findOne({});
    if (section) {
      section.title = title;
      section.description = description;
      section.image = image;
      section.updatedAt = Date.now();
      await section.save();
    } else {
      section = new SolutionSection({ title, description, image });
      await section.save();
    }

    res.status(200).json({ message: "Solution Section updated", data: section });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = { getSolutionSection, updateSolutionSection };
