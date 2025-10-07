import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BASE = "https://fitnesstrac-kr.herokuapp.com/api";

export default function RoutinesPage() {
  const token = localStorage.getItem("token");
  const [routines, setRoutines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const res = await fetch(`${BASE}/routines`);
      if (!res.ok) throw new Error("Failed to fetch routines");
      const data = await res.json();
      setRoutines(data);
      setError("");
    } catch (e) {
      setError(e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function createRoutine(e) {
    e.preventDefault();
    if (!token) return;
    setSubmitting(true);
    try {
      const res = await fetch(`${BASE}/routines`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, goal }),
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        throw new Error(t || "Create failed");
      }
      setName("");
      setGoal("");
      setFormError("");
      await load();
    } catch (e) {
      setFormError(e.message || "Create failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p>Loading…</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="stack">
      <h1>Routines</h1>

      {token && (
        <form onSubmit={createRoutine} className="card">
          <h2>Create Routine</h2>
          <label>
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Goal
            <input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              required
            />
          </label>
          <button disabled={submitting}>Create</button>
          {formError && <p className="error">{formError}</p>}
        </form>
      )}

      <ul className="list">
        {routines.map((r) => (
          <li key={r.id} className="card">
            <Link to={`/routines/${r.id}`}>
              <strong>{r.name}</strong>
            </Link>
            <div>Goal: {r.goal}</div>
            <div>By: {r.creatorName}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
