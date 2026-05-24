const express = require("express");
const router = express.Router();
const Skill = require("../models/Skill");
const { protect, adminOnly } = require("../middleware/auth");

// GET /api/skills — Public
router.get("/", async (req, res) => {
  try {
    const skills = await Skill.find().sort({ category: 1, order: 1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/skills — Admin only
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json(skill);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// PUT /api/skills/:id — Admin only
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!skill) return res.status(404).json({ error: "Skill not found" });
    res.json(skill);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE /api/skills/:id — Admin only
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: "Skill deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
