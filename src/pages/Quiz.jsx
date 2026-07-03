import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function Quiz() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    fetchQuestions();
  }, [category]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);

      const response = await api.get(`/questions/${category}`);

      setQuestions(response.data || []);
      setCurrent(0);
      setScore(0);
      setUserAnswers([]);
      setTimeLeft(30);

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (questions.length === 0) return;

    if (timeLeft === 0) {
      handleAnswer(null);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, questions]);

  useEffect(() => {
    setTimeLeft(30);
  }, [current]);

  const handleAnswer = async (selected) => {

  const correctAnswer = questions[current].answer;

  const isCorrect =
    selected !== null &&
    selected === correctAnswer;

  const updatedScore =
    isCorrect ? score + 1 : score;

  const updatedAnswers = [
    ...userAnswers,
    {
      question: questions[current].question,
      selected,
      correct: correctAnswer,
      isCorrect,
    },
  ];

  const isLastQuestion =
    current === questions.length - 1;

  if (!isLastQuestion) {

    setScore(updatedScore);
    setUserAnswers(updatedAnswers);
    setCurrent((prev) => prev + 1);

  } else {

    const correctCount =
      updatedAnswers.filter(
        (a) => a.isCorrect
      ).length;

    const wrongCount =
      questions.length - correctCount;

    const percentage =
      (updatedScore / questions.length) * 100;

    try {

  const userId = Number(
    localStorage.getItem("userId")
  );

  await api.post("/result", {
    userId: userId,
    category: category,
    score: updatedScore,
    totalQuestions: questions.length,
    percentage: percentage
  });

  console.log("Result Saved Successfully");

} catch (error) {

  console.error(
    "Failed to Save Result",
    error
  );

}

    navigate("/result", {
      state: {
        score: updatedScore,
        total: questions.length,
        category,
        correctCount,
        wrongCount,
        answers: updatedAnswers,
      },
    });

  }

};

  if (loading) {
    return ;
  }

  if (!loading && questions.length === 0) {
    return <h1>No Questions Found</h1>;
  }

  const q = questions[current];

  return (
    <div className="quiz">
      <div className="quiz-card">

        <h1>{category} Quiz</h1>

        <div className="question-badge">
          Question {current + 1} / {questions.length}
        </div>

        <div className="timer">
          {timeLeft}
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${
                ((current + 1) /
                  questions.length) *
                100
              }%`,
            }}
          />
        </div>

        <h2 className="question">
          {q.question}
        </h2>

        <div className="quiz-options">
          {[q.option1, q.option2, q.option3, q.option4].map(
            (opt, index) => (
              <button
                key={index}
                className="option-btn"
                onClick={() =>
                  handleAnswer(opt)
                }
              >
                {opt}
              </button>
            )
          )}
        </div>

      </div>
    </div>
  );
}

export default Quiz;