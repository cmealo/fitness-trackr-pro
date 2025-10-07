// src/layout/Navbar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

/** Navbar with site navigation links */
export default function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <header>
      <p>Fitness Trackr</p>
      <nav className="row gap">
        <NavLink to="/activities" className={linkClass}>
          Activities
        </NavLink>
        <NavLink to="/routines" className={linkClass}>
          Routines
        </NavLink>

        {token ? (
          <button
            onClick={() => {
              logout();
              navigate("/activities");
            }}
          >
            Log out
          </button>
        ) : (
          <>
            <NavLink to="/register" className={linkClass}>
              Register
            </NavLink>
            <NavLink to="/login" className={linkClass}>
              Login
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
