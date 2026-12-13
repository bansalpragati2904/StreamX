
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
    const navigate = useNavigate();

    const [showSignupForm, setShowSignupForm] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [signupEmail, setSignupEmail] = useState("");
    const [signupPassword, setSignupPassword] = useState("");

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [pageMessage, setPageMessage] = useState("");
    const [signupMessage, setSignupMessage] = useState("");

    function clearMessages() {
        setEmailError("");
        setPasswordError("");
        setPageMessage("");
        setSignupMessage("");
    }

    function showSignup() {
        setShowSignupForm(true);
        clearMessages();
    }

    function showLogin() {
        setShowSignupForm(false);
        clearMessages();
    }

    function login() {
        clearMessages();

        if (!email.trim()) {
            setEmailError("Please enter your email.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setEmailError("Please enter a valid email.");
            return;
        }

        if (!password.trim()) {
            setPasswordError("Please enter your password.");
            return;
        }

        const savedUser = JSON.parse(
            localStorage.getItem("streamx-user") || "null"
        );

        if (
            savedUser &&
            savedUser.email.toLowerCase() === email.trim().toLowerCase() &&
            savedUser.password === password
        ) {
            localStorage.setItem("streamx-logged-in", "true");
            navigate("/home");
        } else {
            setPageMessage("Invalid email or password. Please sign up first.");
        }
    }

    function signup() {
        clearMessages();

        if (
            !name.trim() ||
            !age ||
            !signupEmail.trim() ||
            !signupPassword.trim()
        ) {
            setSignupMessage("Please fill all the fields.");
            return;
        }

        if (!/^[a-zA-Z ]+$/.test(name.trim())) {
            setSignupMessage("Please enter a valid name.");
            return;
        }

        if (Number(age) < 1 || Number(age) > 100) {
            setSignupMessage("Please enter a valid age.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupEmail.trim())) {
            setSignupMessage("Please enter a valid email.");
            return;
        }

        if (signupPassword.length < 6) {
            setSignupMessage("Password must be at least 6 characters.");
            return;
        }

        const existingUser = JSON.parse(
            localStorage.getItem("streamx-user") || "null"
        );

        if (
            existingUser &&
            existingUser.email.toLowerCase() === signupEmail.trim().toLowerCase()
        ) {
            setSignupMessage("This email is already registered.");
            return;
        }

        const user = {
            name: name.trim(),
            age: age,
            email: signupEmail.trim(),
            password: signupPassword
        };

        localStorage.setItem("streamx-user", JSON.stringify(user));

        setEmail(signupEmail.trim());
        setPassword("");

        setName("");
        setAge("");
        setSignupEmail("");
        setSignupPassword("");

        setShowSignupForm(false);
        setPageMessage("Account created successfully. Please sign in.");
    }

    return (
        <div className="login-page">

            <div className="top">
                <h1>STREAMX</h1>
            </div>

            <div className="login-box">

                {!showSignupForm ? (

                    <div id="loginForm">

                        <h2>Sign In</h2>

                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={event => setEmail(event.target.value)}
                        />

                        <p className="error-message">{emailError}</p>

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={event => setPassword(event.target.value)}
                        />

                        <p className="error-message">{passwordError}</p>

                        <p className="error-message">{pageMessage}</p>

                        <button onClick={login}>
                            Sign In
                        </button>

                        <p>
                            New to StreamX?{" "}
                            <a
                                href="#"
                                onClick={event => {
                                    event.preventDefault();
                                    showSignup();
                                }}
                            >
                                Sign up now
                            </a>
                        </p>

                    </div>

                ) : (

                    <div id="signupForm">

                        <h2>Create Account</h2>

                        <input
                            type="text"
                            placeholder="Your Name"
                            value={name}
                            onChange={event => setName(event.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Your Age"
                            min="1"
                            max="100"
                            value={age}
                            onChange={event => setAge(event.target.value)}
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            value={signupEmail}
                            onChange={event => setSignupEmail(event.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Password (minimum 6 characters)"
                            value={signupPassword}
                            onChange={event => setSignupPassword(event.target.value)}
                        />

                        <p className="error-message">
                            {signupMessage}
                        </p>

                        <button onClick={signup}>
                            Sign Up
                        </button>

                        <p>
                            Already have an account?{" "}
                            <a
                                href="#"
                                onClick={event => {
                                    event.preventDefault();
                                    showLogin();
                                }}
                            >
                                Sign in
                            </a>
                        </p>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Login;
