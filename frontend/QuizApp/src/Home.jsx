import { useState } from "react";
import axios from "axios";

function Home({ onStartQuiz }) {
  const [subject, setSubject] = useState("JavaScript");
  const [difficulty, setDifficulty] = useState("Easy");
  const [num, setNum] = useState(5);
  const [loading, setLoading] = useState(false);

  const generateQuiz = async () => {
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/gemini/generate-questions", {
        subject,
        difficulty,
        count: num   // ✅ Correct field name
      });

      console.log("Frontend received:", res.data);

      onStartQuiz(res.data);  // ✅ backend returns array directly
    } catch (err) {
      console.error("Error generating quiz:", err);
      alert("Failed to generate quiz!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="bg-gray-800 p-10 rounded-xl w-full max-w-lg">
        <h1 className="text-3xl font-bold mb-6 text-blue-400">AI Quiz Generator</h1>

        <label>Subject</label>
        <select
          className="w-full p-3 bg-gray-700 rounded mb-4"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          <option>HTML</option>
          <option>CSS</option>
          <option>JavaScript</option>
          <option>React</option>
          <option>Node.js</option>
        </select>

        <label>Difficulty</label>
        <select
          className="w-full p-3 bg-gray-700 rounded mb-4"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <label>Number of Questions</label>
        <input
          type="number"
          className="w-full p-3 bg-gray-700 rounded mb-6"
          value={num}
          onChange={(e) => setNum(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 py-3 rounded-lg"
          onClick={generateQuiz}
        >
          {loading ? "Generating..." : "Start Quiz"}
        </button>
      </div>
    </div>
  );
}

export default Home;
