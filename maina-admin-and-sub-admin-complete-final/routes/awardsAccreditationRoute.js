const express = require("express");
const router = express.Router();
const { updateAwardsAccreditation, getAwardsAccreditation } = require("../controllers/awardsAccreditationController");

router.get("/", getAwardsAccreditation);
router.post("/update", updateAwardsAccreditation);

module.exports = router;
