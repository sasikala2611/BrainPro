import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {

  const [profile, setProfile] = useState({});

  const navigate = useNavigate();

  useEffect(() => {

    const userId =
        localStorage.getItem("userId");

    fetch(
        `http://localhost:8080/profile/${userId}`
    )
        .then(res => res.json())
        .then(data => {

            setProfile(data);

        });

}, []);

  return (

  <div className="profile-page">

   

    <div className="profile-header">

      <div className="profile-left">

        <div className="profile-avatar">
          {profile.name?.charAt(0)}
        </div>

        <div className="profile-info">

          <h1>{profile.name}</h1>

          <p>{profile.email}</p>

        </div>

      </div>

      <div className="profile-rank">

        <h2>BrainPro Learner</h2>

        <span>Keep Growing 🚀</span>

      </div>

    </div>

    <div className="stats-grid">

      <div className="stat-card">

        <div className="stat-title">
          Tests Taken
        </div>

        <div className="stat-value">
          {profile.testsTaken}
        </div>

      </div>

      <div className="stat-card">

        <div className="stat-title">
          Average Score
        </div>

        <div className="stat-value">
          {profile.averageScore?.toFixed(1)}%
        </div>

      </div>

      <div className="stat-card">

        <div className="stat-title">
          Highest Score
        </div>

        <div className="stat-value">
          {profile.highestScore}%
        </div>

      </div>

      <div className="stat-card">

        <div className="stat-title">
          Lowest Score
        </div>

        <div className="stat-value">
          {profile.lowestScore}%
        </div>

      </div>

    </div>

    <div className="analytics">

      <div className="card">

        <h2>✅ Strong Areas</h2>

        <div className="topics">

          {profile.strongTopics?.map((topic, index) => (

            <span
              key={index}
              className="topic strong"
            >
              {topic}
            </span>

          ))}

        </div>

      </div>

      <div className="card">

        <h2>📌 Areas To Improve</h2>

        <div className="topics">

          {profile.improveTopics?.map((topic, index) => (

            <span
              key={index}
              className="topic improve"
            >
              {topic}
            </span>

          ))}

        </div>

      </div>

    </div>

    <div className="motivation-card">

      {profile.motivation}

    </div>

    <div className="back-btn-container">

    <button
        className="back-btn"
        onClick={() => navigate("/dashboard")}
    >
        ← Back to Dashboard
    </button>

</div>

  </div>

);

}

export default Profile;