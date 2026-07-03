import { useLocation, useNavigate } from "react-router-dom";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state;

  if (!data) {
    return (
      <div className="result-page">
        <div className="result-header">
          <h1>No Result Found</h1>
          <button
            className="result-btn"
            onClick={() => navigate("/dashboard")}
          >
            Go Dashboard
          </button>
        </div>
      </div>
    );
  }

  const {
    score,
    total,
    category,
    correctCount,
    wrongCount,
    answers,
  } = data;

  const accuracy = Math.round((score / total) * 100);

  return (
    <div className="result-page">

      <div className="result-header">
        <h1> Quiz Result</h1>
        <h2>{category}</h2>
      </div>

      <div className="result-stats">

        <div className="stat-card">
          <h2>{score}/{total}</h2>
          <p>Score</p>
        </div>

        <div className="stat-card">
          <h2>{correctCount}</h2>
          <p>Correct</p>
        </div>

        <div className="stat-card">
          <h2>{wrongCount}</h2>
          <p>Wrong</p>
        </div>

        <div className="stat-card">
          <h2>{accuracy}%</h2>
          <p>Accuracy</p>
        </div>

      </div>

      <h2 className="review-title">
        Question Review
      </h2>

      {answers?.map((a, i) => (
        <div
          key={i}
          className={`review-card ${
            a.isCorrect ? "correct" : "wrong"
          }`}
        >
          <p className="question-text">
            Q{i + 1}. {a.question}
          </p>

          <p className="user-answer">
            <strong>Your Answer:</strong>{" "}
            {a.selected || "Not Answered"}
          </p>

          <p className="correct-answer">
            <strong>Correct Answer:</strong>{" "}
            {a.correct}
          </p>

          <p>
            {a.isCorrect ? "✅ Correct" : "❌ Wrong"}
          </p>
        </div>
      ))}

      <button
        className="result-btn"
        onClick={() => navigate("/dashboard")}
      >
        Back to Dashboard
      </button>

    </div>
  );
}

export default ResultPage;