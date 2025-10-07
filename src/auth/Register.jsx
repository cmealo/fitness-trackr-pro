import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.currentTarget));
    try {
      setError(null);
      await register(formData);
      navigate("/activities");
    } catch (e) {
      setError(e.message || "Register failed");
    }
  };

  return (
    <div className="stack">
      <h1>Register</h1>
      <form onSubmit={onSubmit} className="card">
        <label>
          Username <input name="username" required />
        </label>
        <label>
          Password <input name="password" type="password" required />
        </label>
        <button>Create Account</button>
      </form>
      {error && <p className="error">{error}</p>}
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}
