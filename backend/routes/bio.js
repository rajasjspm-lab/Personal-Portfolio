const express = require("express");
const router = express.Router();
const Bio = require("../models/Bio");
const { protect, adminOnly } = require("../middleware/auth");

// GET /api/bio — Public
router.get("/", async (req, res) => {
  try {
    const bio = await Bio.findOne();
    if (!bio) return res.status(404).json({ error: "Bio not found" });
    res.json(bio);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/bio — Admin: create or update (upsert)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    let bio = await Bio.findOne();
    if (bio) {
      bio = await Bio.findByIdAndUpdate(bio._id, req.body, { new: true, runValidators: true });
    } else {
      bio = await Bio.create(req.body);
    }
    res.json(bio);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
