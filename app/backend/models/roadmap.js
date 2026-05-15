const mongoose = require("mongoose");

const roadmapSchema = new mongoose.Schema({
  roadmap_title: String,
  category: String,
  total_edcoins: Number,
  total_time: Number
});

module.exports = mongoose.model("Roadmap", roadmapSchema);