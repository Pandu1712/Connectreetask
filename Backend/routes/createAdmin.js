// routes/createAdmin.js
const express = require("express");
const User = require("../models/UsersModel");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const adminExists = await User.findOne({ role: "Admin" });
    if (adminExists) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const admin = await User.create({
      username: "SuperAdmin",
      email: "admin@example.com",
      password: "admin123", // will be hashed automatically by UserSchema.pre("save")
      role: "Admin",
    });

    res.json({ message: "Admin created", admin });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
