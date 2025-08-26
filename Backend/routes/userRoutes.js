const express = require("express");
const {
  registerUser,
  login,
  getUsers,
  getUserById,
} = require("../controllers/userCont");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();


router.post("/login", login);

router.post("/", protect, registerUser);     
router.get("/", protect, getUsers);          
router.get("/:id", protect, getUserById);    
module.exports = router;