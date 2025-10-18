const express = require("express");
const router = express.Router();
const Visitor = require("../models/Visitor");

// ✅ Get visitor by contact number
router.get("/:contactNumber", async (req, res) => {
  try {
    const visitor = await Visitor.findOne({ contactNumber: req.params.contactNumber });
    if (!visitor) return res.status(404).json({ message: "Visitor not found" });
    res.json(visitor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Create new visitor
router.post("/", async (req, res) => {
  try {
    const newVisitor = new Visitor(req.body);
    await newVisitor.save();
    res.status(201).json({ message: "Visitor saved successfully", visitor: newVisitor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Update existing visitor by contact number
router.put("/:contactNumber", async (req, res) => {
  try {
    const updatedVisitor = await Visitor.findOneAndUpdate(
      { contactNumber: req.params.contactNumber },
      req.body,
      { new: true }
    );
    if (!updatedVisitor) return res.status(404).json({ message: "Visitor not found" });
    res.json({ message: "Visitor updated successfully", visitor: updatedVisitor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
