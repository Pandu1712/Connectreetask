// controllers/cardController.js
const Card = require("../models/CardsModel");
const User = require("../models/UsersModel");

// ✅ Add a new card (Admin & Manager)
exports.addCard = async function (req, res) {
  try {
    if (req.user.role === "User") {
      return res.status(403).json({ message: "Users are not allowed to create cards" });
    }

    const { title, description, assignedTo, ...extraFields } = req.body;

    // check assigned user exists
    const userToAssign = await User.findById(assignedTo);
    if (!userToAssign) {
      return res.status(400).json({ message: "Assigned user does not exist" });
    }

    // Managers can only assign tasks to themselves
    if (req.user.role === "Manager" && assignedTo !== String(req.user._id)) {
      return res.status(403).json({ message: "Managers can only assign cards to themselves" });
    }

    const newCard = new Card({
      title,
      description,
      assignedTo,
      createdBy: req.user._id,
      ...extraFields,
    });

    await newCard.save();

    const populated = await newCard.populate("assignedTo createdBy", "username role email");
    return res.status(201).json(populated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ✅ Fetch cards depending on role
exports.listCards = async function (req, res) {
  try {
    let query = {};

    if (req.user.role === "User") {
      query = { assignedTo: req.user._id };
    }

    const allCards = await Card.find(query).populate(
      "assignedTo createdBy",
      "username role email"
    );

    return res.json(allCards);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ✅ Edit a card
exports.editCard = async function (req, res) {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) {
      return res.status(404).json({ message: "Card not found" });
    }

    // Admin can edit everything
    if (req.user.role !== "Admin" && card.assignedTo.toString() !== String(req.user._id)) {
      return res.status(403).json({ message: "You cannot update this card" });
    }

    Object.assign(card, req.body);
    await card.save();

    const populated = await card.populate("assignedTo createdBy", "username role email");
    return res.json(populated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ✅ Delete card (Admin only)
exports.removeCard = async function (req, res) {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ message: "Only admins can delete cards" });
    }

    const deleted = await Card.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Card not found" });
    }

    return res.json({ message: "Card removed successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ✅ Get a single card
exports.getCard = async function (req, res) {
  try {
    const card = await Card.findById(req.params.id).populate(
      "assignedTo createdBy",
      "username role email"
    );

    if (!card) {
      return res.status(404).json({ message: "Card not found" });
    }

    // Role checks
    if (req.user.role === "User" && card.assignedTo && String(card.assignedTo._id) !== String(req.user._id)) {
      return res.status(403).json({ message: "You are not allowed to view this card" });
    }

    return res.json(card);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
