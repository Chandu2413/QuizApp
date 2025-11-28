import mongoose from "mongoose";

const ScoreSchema = new mongoose.Schema({
  name: String,
  score: Number,
  time: String
});

export default mongoose.model("Score", ScoreSchema);
