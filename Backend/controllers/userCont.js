// controllers/userController.js
const User = require("../models/UsersModel");
const jwt = require("jsonwebtoken");

// 🔑 helper: issue token
function issueToken(userId, role) {
  return jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
}

// ✅ Admin creates User/Manager
exports.createUser = async function (req, res) {
  try {
    const { username, email, password, role } = req.body;

    if (req.user.role !== "Admin") {
      return res.status(403).json({ message: "Access denied: Admins only" });
    }

    if (!["User", "Manager"].includes(role)) {
      return res.status(400).json({ message: "Invalid role provided" });
    }

    const newUser = new User({ username, email, password, role });
    await newUser.save();

    return res.status(201).json({
      message: "Account successfully created",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ✅ Login (Admin/Manager/User)
exports.signIn = async function (req, res) {
  const { email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    const validPassword =
      existingUser && (await existingUser.matchPassword(password));

    if (!validPassword) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    return res.json({
      id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
      role: existingUser.role,
      token: issueToken(existingUser._id, existingUser.role),
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ✅ Fetch all users (Admin only)
exports.listUsers = async function (req, res) {
  try {
    if (req.user.role !== "Admin") {
      return res
        .status(403)
        .json({ message: "Only admins can access the users list" });
    }

    const users = await User.find({}, "_id username email role");
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ✅ Fetch one user (Admin or self)
exports.getUser = async function (req, res) {
  try {
    const targetUser = await User.findById(req.params.id).select(
      "_id username email role"
    );

    if (!targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const isSelf = req.user._id.toString() === targetUser._id.toString();
    if (req.user.role !== "Admin" && !isSelf) {
      return res
        .status(403)
        .json({ message: "You are not authorized to view this profile" });
    }

    return res.json(targetUser);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
