import { useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa6";

import html from "../assets/html.png";
import css from "../assets/css.png";
import js from "../assets/javascript3.png";
import reactimg from "../assets/react.png";
import java from "../assets/java.png";
import spring from "../assets/springboot.png";
import sql from "../assets/sql.jpg";
import dsa from "../assets/dsa1.png";
import aptitude from "../assets/aptitude2.png";

function Dashboard() {

  const navigate = useNavigate();

  const categories = [
    { name: "HTML", image: html },
    { name: "CSS", image: css },
    { name: "JavaScript", image: js },
    { name: "React", image: reactimg },
    { name: "Java", image: java },
    { name: "Spring Boot", image: spring },
    { name: "SQL", image: sql },
    { name: "DSA", image: dsa },
    { name: "Aptitude", image: aptitude }
  ];

  const startQuiz = (subject) => {
    navigate(`/quiz/${subject}`);
  };

  return (
    <div className="dashboard">

      {/* Navbar */}
      <div className="navbar">

        <h2 className="logo">
          Brain<span>Pro</span>
        </h2>

        <button
          className="profile-btn"
          onClick={() => navigate("/profile")}
        >
          <FaUser className="profile-icon" />
          <span>Profile</span>
        </button>

      </div>

      <h1>Select Your Practice Area</h1>

      <div className="card-container">

        {categories.map((item, index) => (

          <div
            className="card"
            key={index}
            onClick={() => startQuiz(item.name)}
          >

            <img
              src={item.image}
              alt={item.name}
            />

            <h3>{item.name}</h3>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dashboard;