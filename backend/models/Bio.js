const mongoose = require("mongoose");

const bioSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    title: { type: String, required: true },
    tagline: { type: String, default: "" },
    about: { type: String, required: true },
    avatarUrl: { type: String, default: "" },
    email: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    twitter: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    location: { type: String, default: "" },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bio", bioSchema);
