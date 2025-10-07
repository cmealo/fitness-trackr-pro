// src/auth/Login.jsx
import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, Link } from "react-router-dom";

/** A form that allows users to log into an existing account. */
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const tryLogin = async (formData) => {
    setError(null);
    try {
      await login(formData);
      navigate("/activities");
    } catch (e) {
      setError(e.message || "Login failed");
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.currentTarget));
    tryLogin(formData);
  };

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={onSubmit}>
        <label>
          Username
          <input name="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" required />
        </label>
        <button>Log in</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <p>
        New here? <Link to="/register">Create an account</Link>
      </p>
    </>
  );
}
