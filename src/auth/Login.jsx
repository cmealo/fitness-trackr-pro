import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.currentTarget));
    try {
      setError(null);
      await login(formData);
      navigate("/activities");
    } catch (e) {
      setError(e.message || "Login failed");
    }
  };

  return (
    <div className="stack">
      <h1>Login</h1>
      <form onSubmit={onSubmit} className="card">
        <label>
          Username <input name="username" required />
        </label>
        <label>
          Password <input name="password" type="password" required />
        </label>
        <button>Log in</button>
      </form>
      {error && <p className="error">{error}</p>}
      <p>
        New here? <Link to="/register">Create an account</Link>
      </p>
    </div>
  );
}
