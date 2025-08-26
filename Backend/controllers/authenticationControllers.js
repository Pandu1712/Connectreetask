const User = require("../models/UsersModel");
const jwt = require("jsonwebtoken");

// Utility for creating JWT
function createJwt(userId, userRole) {
  return jwt.sign(
    { id: userId, role: userRole },
    process.env.JWT_SECRET,
    { expiresIn: "24h" }
  );
}

// ✅ Controller: Admin adds User/Manager
exports.createUser = async function (req, res) {
  const { username, email, password, role } = req.body;

  try {
    if (!role || (role !== "User" && role !== "Manager")) {
      return res.status(400).json({ message: "Role must be User or Manager" });
    }

    const newUser = new User({ username, email, password, role });
    await newUser.save();

    return res.status(201).json({
      success: true,
      message: "Account successfully created",
      data: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ Controller: Login
exports.signIn = async function (req, res) {
  const { email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const passwordMatch = await existingUser.matchPassword(password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    return res.json({
      id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
      role: existingUser.role,
      token: createJwt(existingUser._id, existingUser.role),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
