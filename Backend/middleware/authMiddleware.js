// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// 🔒 Verify JWT and attach user
async function authenticate(req, res, next) {
  try {
    let token;

    // Extract Bearer token
    if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res
        .status(401)
        .json({ message: "Authentication required: no token provided" });
    }

    // Validate token
    const decodedPayload = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user (excluding password)
    const currentUser = await User.findById(decodedPayload.id).select(
      "-password"
    );
    if (!currentUser) {
      return res.status(401).json({ message: "User not found or inactive" });
    }

    req.user = currentUser;
    return next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Token invalid or expired", error: err.message });
  }
}

// 🎯 Restrict access by role(s)
function restrictTo(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ message: "Forbidden: insufficient privileges" });
    }
    next();
  };
}

module.exports = { authenticate, restrictTo };
