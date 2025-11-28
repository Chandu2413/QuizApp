import { useState, useEffect } from "react";

function QuizPage({ questions, onSubmit }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(60);

  const q = questions[index];

  useEffect(() => {
    if (timeLeft === 0) {
      onSubmit(0, questions.length);
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  useEffect(() => setTimeLeft(60), [index]);

  const submitQuiz = () => {
    let score = 0;
    questions.forEach((q, i) => {
      if (selected[i] !== null && q.options[selected[i]] === q.answer) score++;
    });
    onSubmit(score, questions.length);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-6">
      <div className="flex justify-between max-w-2xl mx-auto mb-4">
        <h1 className="text-2xl">Quiz</h1>
        <div className="text-xl text-red-400">⏳ {timeLeft}s</div>
      </div>

      <div className="bg-gray-800 max-w-2xl mx-auto p-6 rounded-xl">
        <h2 className="text-xl mb-4">{index + 1}. {q.question}</h2>

        {q.options.map((opt, i) => (
          <div
            key={i}
            onClick={() => {
              const temp = [...selected];
              temp[index] = i;
              setSelected(temp);
            }}
            className={`p-3 my-2 rounded cursor-pointer border 
              ${selected[index] === i ? "bg-blue-600" : "bg-gray-700"}`}
          >
            {opt}
          </div>
        ))}

        <div className="flex justify-between mt-6">
          <button
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
            className="px-4 py-2 bg-gray-700 rounded"
          >
            Previous
          </button>

          {index === questions.length - 1 ? (
            <button
              onClick={submitQuiz}
              className="px-6 py-2 bg-green-600 rounded"
            >
              Submit
            </button>
          ) : (
            <button
              onClick={() => setIndex(index + 1)}
              className="px-6 py-2 bg-blue-600 rounded"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuizPage;
