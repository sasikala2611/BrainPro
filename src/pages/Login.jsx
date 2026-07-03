import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async () => {

        if (!email.trim() || !password.trim()) {
            alert("Please enter email and password.");
            return;
        }

        try {

            const response = await api.post("/login", {
                email,
                password
            });

            if (response.data.id) {

                if (rememberMe) {

                    localStorage.setItem("userId", response.data.id);
                    localStorage.setItem("userName", response.data.name);

                } else {

                    sessionStorage.setItem("userId", response.data.id);
                    sessionStorage.setItem("userName", response.data.name);

                }

                alert("Login Successful");

                navigate("/dashboard");

            } else {

                alert(response.data);

            }

        } catch (error) {

            alert(error.response?.data || "Login Failed");

        }

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>Welcome Back </h1>

                <p>Login to continue your learning journey.</p>

                {/* Email */}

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
                        onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    />

                </div>

                {/* Password */}

                <div className="input-group">

                    <label htmlFor="password">
                        Password
                    </label>

                    <div className="password-box">

                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                        />

                        <button
                            type="button"
                            className="toggle-password"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>

                    </div>

                </div>

                {/* Remember Me */}

                <div className="options">

                    <label className="remember">

                        <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) =>
                                setRememberMe(e.target.checked)
                            }
                        />

                        Remember Me

                    </label>

                    <Link
                        to="/forgot-password"
                        className="forgot-link"
                    >
                        Forgot Password?
                    </Link>

                </div>

                {/* Login */}

                <button
                    className="login-btn"
                    onClick={handleLogin}
                >
                    Login
                </button>

                <div className="bottom-text">

                    Don't have an account?

                    <Link to="/register">
                        {" "}Sign Up
                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Login;