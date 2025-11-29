import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginSignup.css";

export default function LoginSignup() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const savedUser = JSON.parse(localStorage.getItem("heritageUser"));

    if (!isLogin) {
      // SIGNUP MODE
      const newUser = { name, email, password };
      localStorage.setItem("heritageUser", JSON.stringify(newUser));
      alert("Signup successful! Please log in.");
      setIsLogin(true);
      return;
    }

    // LOGIN MODE
    if (!savedUser) {
      setError("Please SIGN UP first before logging in.");
      return;
    }

    if (savedUser.email !== email) {
      setError("User not found. Check your email.");
      return;
    }

    if (savedUser.password !== password) {
      setError("Incorrect password.");
      return;
    }

    alert("Login successful!");
    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="auth-btn">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="toggle-text">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <span onClick={() => setIsLogin(false)}>Sign Up</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)}>Login</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
