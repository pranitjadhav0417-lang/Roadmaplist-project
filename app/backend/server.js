const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const projectRoot = path.join(__dirname, "../..");
const envPath = path.join(projectRoot, ".env");
const envLocalPath = path.join(projectRoot, ".env.local");
const backendEnvPath = path.join(__dirname, ".env");
const backendEnvLocalPath = path.join(__dirname, ".env.local");

require("dotenv").config({ path: envPath });
require("dotenv").config({ path: backendEnvPath, override: true });
require("dotenv").config({ path: envLocalPath, override: true });
require("dotenv").config({ path: backendEnvLocalPath, override: true });

const mongoUri = process.env.MONGO_URI;
if (!mongoUri || typeof mongoUri !== "string" || !mongoUri.trim()) {
  console.error(
    "\n[API] Missing MONGO_URI. The database URL must be in your env file.\n" +
      `      Add this file (same folder as package.json):\n` +
      `      ${envPath}\n\n` +
      "      Example line inside .env:\n" +
      "      MONGO_URI=mongodb://127.0.0.1:27017/codef\n\n" +
      "      Then run:  npm run seed\n" +
      "      Then run:  npm run dev\n"
  );
  process.exit(1);
}

const app = express();

app.use(cors());
app.use(express.json());

const roadmapRoutes = require("./routes/roadmapRoutes");
app.use("/api/roadmaps", roadmapRoutes);

const PORT = Number(process.env.PORT) || 5000;

mongoose
  .connect(mongoUri.trim())
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("[API] Could not connect to MongoDB:", err.message);
    if (err.code === "ECONNREFUSED" && err.syscall === "querySrv") {
      console.error(
        "\n[API] MongoDB Atlas SRV DNS lookup was refused.\n" +
          "      This usually means your network or DNS is blocking mongodb+srv records.\n" +
          "      Quick local fix: set MONGO_URI=mongodb://127.0.0.1:27017/codef\n" +
          "      Atlas fix: try another DNS/network/VPN setting and confirm Atlas Network Access allows your IP.\n"
      );
    }
    process.exit(1);
  });
