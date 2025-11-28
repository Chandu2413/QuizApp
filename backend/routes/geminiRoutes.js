import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

// use your working model
const MODEL = "gemini-2.5-flash";

router.post("/generate-questions", async (req, res) => {
  try {
    const { subject, difficulty, count } = req.body;

    const prompt = `
Generate ${count} MCQ quiz questions on "${subject}".
Difficulty: ${difficulty}.

Return ONLY valid JSON in this format:
[
  {
    "question": "",
    "options": ["A", "B", "C", "D"],
    "answer": ""
  }
]
`;

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: MODEL
    });

    const result = await model.generateContent(prompt);
    let text = result.response.text();

    console.log("RAW AI OUTPUT:", text);

    // clean markdown
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .replace(/^[^\[]+/g, "")
      .trim();

    const questions = JSON.parse(text);
    return res.json(questions);

  } catch (err) {
    console.log("Gemini Error:", err);
    return res.status(500).json({ error: "AI failed to generate quiz" });
  }
});

export default router;
