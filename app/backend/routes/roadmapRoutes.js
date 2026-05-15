const express = require("express");
const router = express.Router();
const Roadmap = require("../models/roadmap");

router.get("/", async (req, res) => {
  try {
    const data = await Roadmap.find();
    res.json(data); 
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const trimmed = typeof id === "string" ? id.trim() : "";
    if (!/^[a-fA-F0-9]{24}$/.test(trimmed)) {
      return res.status(400).json({ message: "Invalid roadmap id" });
    }
    const doc = await Roadmap.findById(trimmed).lean();
    if (!doc) {
      return res.status(404).json({ message: "Roadmap not found" });
    }
    res.json(doc);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;