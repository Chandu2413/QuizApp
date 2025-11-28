import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Quiz() {
  const [data, setData] = useState([]);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/questions")
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch((err) => console.log(err));
  }, []);

  // Store user answers
  const handleSelect = (qid, value) => {
    setAnswers({ ...answers, [qid]: value });
  };

  // On submit
  const handleSubmit = () => {
    navigate("/result", {
      state: {
        questions: data,
        userAnswers: answers
      }
    });
  };

  return (
    <>
      <h1>Quiz App</h1>

      {data.map((q) => (
        <div key={q.id} style={{ marginBottom: "20px" }}>
          <h3>{q.question}</h3>

          <label>
            <input
              type="radio"
              name={q.id}
              value={q.option1}
              onChange={(e) => handleSelect(q.id, e.target.value)}
            />
            {q.option1}
          </label>
          <br />

          <label>
            <input
              type="radio"
              name={q.id}
              value={q.option2}
              onChange={(e) => handleSelect(q.id, e.target.value)}
            />
            {q.option2}
          </label>
          <br />

          <label>
            <input
              type="radio"
              name={q.id}
              value={q.option3}
              onChange={(e) => handleSelect(q.id, e.target.value)}
            />
            {q.option3}
          </label>
          <br />

          <label>
            <input
              type="radio"
              name={q.id}
              value={q.option4}
              onChange={(e) => handleSelect(q.id, e.target.value)}
            />
            {q.option4}
          </label>
        </div>
      ))}

      <button style={{backgroundColor:"blue" , color:"white"}} onClick={handleSubmit}>Submit Quiz</button>
    </>
  );
}

export default Quiz;
