import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async () => {

        if (!name.trim() || !email.trim() || !password.trim()) {
            alert("Please fill all fields.");
            return;
        }

        try {

            await api.post("/register", {
                name,
                email,
                password
            });

            alert("Registration Successful");

            setName("");
            setEmail("");
            setPassword("");

            navigate("/login");

        } catch (error) {

            console.error(error);
            alert(error.response?.data || "Registration Failed");

        }

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>Create Account</h1>

                <p>Join BrainPro and start practicing.</p>

                <div className="input-group">

                    <label htmlFor="name">
                        Full Name
                    </label>

                    <input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                </div>

                <div className="input-group">

                    <label htmlFor="email">
                        Email Address
                    </label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                </div>

                <div className="input-group">

                    <label htmlFor="password">
                        Password
                    </label>

                    <div className="password-box">

                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            className="toggle-password"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>

                    </div>

                </div>

                <button
                    className="login-btn"
                    onClick={handleRegister}
                >
                    Create Account
                </button>

                <div className="bottom-text">

                    Already have an account?

                    <Link to="/login">
                        {" "}Sign In
                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Register;