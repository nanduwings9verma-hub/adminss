const mongoose = require("mongoose");

const AwardsAccreditationSchema = new mongoose.Schema({
  title: { type: String, default: "Awards And Accreditation" },
  subtitle: { type: String, default: "" },
  images: [
    {
      url: { type: String, default: "" },
      alt: { type: String, default: "" }
    }
  ],
  updatedAt: { type: Date, default: Date.now }
});

const AwardsAccreditation = mongoose.models?.AwardsAccreditation || mongoose.model("AwardsAccreditation", AwardsAccreditationSchema);
module.exports = AwardsAccreditation;
