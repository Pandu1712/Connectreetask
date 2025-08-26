// routes/profile.js
const express = require("express");
const User = require("../models/UsersModel");
const Card = require("../models/CardsModel");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/me", protect, async (req, res) => {
  try {
  
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

 
    const card = await Card.findOne({ assignedTo: req.user._id })
      .populate("assignedTo createdBy", "username email role");

    res.json({
      user,
      card
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.put("/update", protect, async (req, res) => {
  try {
    const updates = req.body;

 
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true }
    ).select("-password");

    let updatedCard = await Card.findOneAndUpdate(
      { assignedTo: req.user._id },
      { $set: updates },
      { new: true }
    ).populate("assignedTo createdBy", "username email role");

    res.json({
      message: "Profile updated successfully",
      user: updatedUser,
      card: updatedCard,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
