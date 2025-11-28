import { useLocation } from "react-router-dom";

function Result() {
  const { state } = useLocation();
  const { questions, userAnswers } = state;

  // Calculate score
  const score = questions.reduce((total, q) => {
    return total + (userAnswers[q.id] === q.answer ? 1 : 0);
  }, 0);

  return (
    <div>
      <h1>Your Score: {score} / {questions.length}</h1>

      <hr />

      <h2>Quiz Review</h2>

      {questions.map((q) => {
        const userAns = userAnswers[q.id];

        return (
          <div key={q.id} style={{ marginBottom: "15px" }}>
            <h3>{q.question}</h3>

            <p><strong>Correct Answer:</strong> {q.answer}</p>

            <p>
              <strong>Your Answer:</strong> 
              {userAns ? userAns : "Not Attempted"}
            </p>

            {/* Logic for result */}
            {userAns ? (
              userAns === q.answer ? (
                <p style={{ color: "green" }}>✓ Correct</p>
              ) : (
                <p style={{ color: "red" }}>✕ Incorrect</p>
              )
            ) : null} 
            {/* If NOT attempted → show nothing */}
          </div>
        );
      })}
    </div>
  );
}

export default Result;
