import dotenv from "dotenv";
dotenv.config({ path: "./.env" });   // Load the .env correctly

console.log("Loaded Gemini Key =", process.env.GEMINI_API_KEY);

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import geminiRoutes from "./routes/geminiRoutes.js";
import Score from "./models/Score.js";

const app = express();

app.use(cors());
app.use(express.json());

// ---------------------------
// MongoDB Connection
// ---------------------------
mongoose
  .connect("mongodb://localhost:27017/quizapp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err.message));

// ---------------------------
// Gemini API Route
// ---------------------------
app.use("/api/gemini", geminiRoutes);

// ---------------------------
// Save Score Route
// ---------------------------
app.post("/api/save-score", async (req, res) => {
  try {
    const { name, score, time } = req.body;

    const saved = await Score.create({ name, score, time });
    console.log("Score saved:", saved);

    res.json({ message: "Score saved" });
  } catch (err) {
    console.log("Save Error:", err.message);
    res.status(500).json({ message: err.message });
  }
});

// ---------------------------
// Leaderboard Route
// ---------------------------
app.get("/api/leaderboard", async (req, res) => {
  try {
    const scores = await Score.find().sort({ score: -1 }).limit(20);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------------------
// Start Server
// ---------------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
