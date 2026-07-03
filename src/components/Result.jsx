import { useLocation, useNavigate } from "react-router-dom";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  console.log("RESULT STATE:", location.state);

  return (
    <div>
      <h1>RESULT PAGE LOADED</h1>

      <pre>
        {JSON.stringify(location.state, null, 2)}
      </pre>

      <button onClick={() => navigate("/dashboard")}>
        Go Dashboard
      </button>
    </div>
  );
}

export default ResultPage;