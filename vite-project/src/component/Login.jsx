// src/component/Login.jsx
import { useNavigate } from "react-router-dom";
import './login.css'; // CSS file for styling

function Login() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/dashboard");
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Welcome Back 👋</h2>
        <p className="subtitle">Enter your name to continue</p>
        <input
          type="text"
          placeholder="Your name"
          className="input-field"
          required
        />
        <button type="submit" className="login-button">Login</button>
      </form>
    </div>
  );
}

export default Login;
