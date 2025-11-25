const AwardsAccreditation = require("../models/AwardsAccreditation");

const updateAwardsAccreditation = async (req, res) => {
  try {
    const { title, subtitle, images } = req.body;

    if (!Array.isArray(images)) {
      return res.status(400).json({ message: "Images must be an array" });
    }

    let data = await AwardsAccreditation.findOne({});
    if (data) {
      // update existing
      data.title = title;
      data.subtitle = subtitle;
      data.images = images;
      data.updatedAt = Date.now();
      await data.save();
    } else {
      // create new
      data = new AwardsAccreditation({ title, subtitle, images });
      await data.save();
    }

    res.status(200).json({ message: "Awards Section updated successfully", data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

const getAwardsAccreditation = async (req, res) => {
  try {
    const data = await AwardsAccreditation.findOne({});
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = { updateAwardsAccreditation, getAwardsAccreditation };
