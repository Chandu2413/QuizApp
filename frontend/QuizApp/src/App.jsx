import { useState } from "react";
import Home from "./Home";
import QuizPage from "./QuizPage";
import Leaderboard from "./Leaderboard";
import axios from "axios";

function App() {
  const [quiz, setQuiz] = useState(null);
  const [result, setResult] = useState(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const handleSubmit = async (score, total) => {
    const name = prompt("Enter your name:");

    await axios.post("http://localhost:5000/api/save-score", {
      name,
      score,
      time: new Date().toISOString()
    });

    setResult({ score, total });
  };

  return (
    <>
      {showLeaderboard ? (
        <Leaderboard onBack={() => setShowLeaderboard(false)} />
      ) : result ? (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
          <div className="bg-gray-800 p-10 rounded-xl text-center">
            <h1 className="text-4xl font-bold text-green-400 mb-4">Quiz Completed!</h1>
            <p className="text-xl mb-6">
              Score: {result.score} / {result.total}
            </p>

            <div className="flex gap-4 justify-center">
              <button
                className="px-6 py-2 bg-blue-600 rounded-lg"
                onClick={() => {
                  setQuiz(null);
                  setResult(null);
                }}
              >
                Try Again
              </button>

              <button
                className="px-6 py-2 bg-yellow-500 rounded-lg"
                onClick={() => setShowLeaderboard(true)}
              >
                Leaderboard
              </button>
            </div>
          </div>
        </div>
      ) : quiz ? (
        <QuizPage questions={quiz} onSubmit={handleSubmit} />
      ) : (
        <Home onStartQuiz={setQuiz} />
      )}
    </>
  );
}

export default App;
