const SolutionApproach = require("../models/SolutionApproach");

// Get the current section data
const getSolutionApproach = async (req, res) => {
  try {
    const data = await SolutionApproach.findOne({});
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Create / Update section data
const updateSolutionApproach = async (req, res) => {
  try {
    const { subtitle, title, description, image, backgroundImage } = req.body;

    let data = await SolutionApproach.findOne({});
    if (data) {
      data.subtitle = subtitle;
      data.title = title;
      data.description = description;
      data.image = image;
      data.backgroundImage = backgroundImage;
      data.updatedAt = Date.now();
      await data.save();
    } else {
      data = new SolutionApproach({ subtitle, title, description, image, backgroundImage });
      await data.save();
    }

    res.status(200).json({ message: "Section updated successfully", data });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  getSolutionApproach,
  updateSolutionApproach
};
