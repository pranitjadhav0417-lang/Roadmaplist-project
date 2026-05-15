const mongoose = require("mongoose");
const path = require("path");
import dotenv from "dotenv";

const projectRoot = path.join(__dirname, "../..");
require("dotenv").config({ path: path.join(projectRoot, ".env") });
require("dotenv").config({
  path: path.join(__dirname, ".env"),
  override: true,
});
require("dotenv").config({
  path: path.join(projectRoot, ".env.local"),
  override: true,
});
require("dotenv").config({
  path: path.join(__dirname, ".env.local"),
  override: true,
});

const Roadmap = require("./models/roadmap");

const data = [
  { roadmap_title: "Full Stack Web Development ", category: "Development", total_edcoins: 1200, total_time: 2700 },
  { roadmap_title: "UI/UX Design Basics", category: "Design", total_edcoins: 800, total_time: 1800 },
  { roadmap_title: "Digital Marketing Mastery", category: "Marketing", total_edcoins: 950, total_time: 1680 },
  { roadmap_title: "React Native App Development", category: "Mobile Development", total_edcoins: 1400, total_time: 3000 },
  { roadmap_title: "Data Structures & Algorithms", category: "Programming", total_edcoins: 1600, total_time: 3600 },
  { roadmap_title: "Cloud Computing Fundamentals", category: "Cloud", total_edcoins: 1100, total_time: 2100 },
  { roadmap_title: "AI & Machine Learning", category: "Artificial Intelligence", total_edcoins: 2000, total_time: 4500 },
  { roadmap_title: "Cyber Security Essentials", category: "Security", total_edcoins: 1250, total_time: 2400 },
  { roadmap_title: "DevOps Engineering", category: "DevOps", total_edcoins: 1500, total_time: 3300 },
  { roadmap_title: "Blockchain Development", category: "Web3", total_edcoins: 1700, total_time: 3900 }
];

const mongoUri = process.env.MONGO_URI;
if (!mongoUri || typeof mongoUri !== "string" || !mongoUri.trim()) {
  console.error(
    "\n[API] Missing MONGO_URI. Add it to .env in the project root.\n" +
      "      Example: MONGO_URI=mongodb://127.0.0.1:27017/codef\n"
  );
  process.exit(1);
}

mongoose.connect(mongoUri.trim())
  .then(async () => {
    console.log("Connected for seeding");

    await Roadmap.deleteMany();
    await Roadmap.insertMany(data);

    console.log("Data inserted ");
    process.exit();
  })
  .catch((err) => {
    console.error("[API] Could not connect to MongoDB:", err.message);
    if (err.code === "ECONNREFUSED" && err.syscall === "querySrv") {
      console.error(
        "\n[API] MongoDB Atlas SRV DNS lookup was refused.\n" +
          "      Quick local fix: set MONGO_URI=mongodb://127.0.0.1:27017/codef\n" +
          "      Atlas fix: try another DNS/network/VPN setting and confirm Atlas Network Access allows your IP.\n"
      );
    }
    process.exit(1);
  });
