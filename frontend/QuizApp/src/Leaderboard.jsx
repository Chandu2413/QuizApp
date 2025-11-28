import { useEffect, useState } from "react";
import axios from "axios";

function Leaderboard({ onBack }) {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/leaderboard").then((res) => {
      setScores(res.data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-yellow-400 mb-6">🏆 Leaderboard</h1>

      <div className="w-full max-w-2xl bg-gray-800 p-6 rounded-xl">
        {scores.map((s, i) => (
          <div
            key={i}
            className="flex justify-between bg-gray-700 p-3 rounded mb-2"
          >
            <span>#{i + 1} {s.name}</span>
            <span className="text-green-400">{s.score}</span>
          </div>
        ))}
      </div>

      <button onClick={onBack} className="mt-6 px-6 py-2 bg-blue-600 rounded">
        Back
      </button>
    </div>
  );
}

export default Leaderboard;
