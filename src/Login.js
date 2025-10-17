import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import "./login.css";
import LandingPage from "./Pages/LandingPage";
import MastersPage from "./Pages/MastersPage";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate(); 

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "barath" && password === "123456") {
      setIsSuccess(true);
      setMessage("Login successful! Redirecting...");
      setTimeout(() => {
        navigate("/landing", { state: { username } }); 
      }, 1000);
    } else {
      setIsSuccess(false);
      setMessage("Invalid username or password");
    }
  };

  return (
    <div className="login-container">
      <h1>Welcome</h1>
      <h2>Login to continue</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      {message && (
        <p className={`message ${isSuccess ? "success" : "error"}`}>{message}</p>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/masters" element={<MastersPage />} />
      </Routes>
    </Router>
  );
}

export default App;
