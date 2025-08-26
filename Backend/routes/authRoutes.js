
const express = require("express");
const { registerUser, login } = require("../controllers/authenticationControllers");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();


router.post("/register", protect, authorize("Admin"), registerUser);
router.post("/login", login);

module.exports = router;
