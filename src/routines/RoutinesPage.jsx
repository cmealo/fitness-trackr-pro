import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BASE = "https://fitnesstrac-kr.herokuapp.com/api";

export default function RoutinesPage() {
  const token = localStorage.getItem("token");
  const [routines, setRoutines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [createError, setCreateError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const res = await fetch(`${BASE}/routines`);
      if (!res.ok) throw new Error("Failed to fetch routines");
      const data = await res.json();
      setRoutines(data);
      setPageError("");
    } catch (e) {
      setPageError(e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onCreate(e) {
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
        throw new Error(t || "Create routine failed");
      }
      setName("");
      setGoal("");
      setCreateError("");
      await load();
    } catch (e) {
      setCreateError(e.message || "Create routine failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p>Loading…</p>;
  if (pageError) return <p className="error">{pageError}</p>;

  return (
    <div className="stack">
      <h1>Routines</h1>

      {token && (
        <form onSubmit={onCreate} className="card">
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
          {createError && <p className="error">{createError}</p>}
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
