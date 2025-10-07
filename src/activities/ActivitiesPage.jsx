import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const BASE = "https://fitnesstrac-kr.herokuapp.com/api";

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${BASE}/activities`);
        if (!res.ok) throw new Error("Failed to load activities");
        const data = await res.json();
        setActivities(data);
        setErr("");
      } catch (e) {
        setErr(e.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>Loading…</p>;
  if (err) return <p className="error">{err}</p>;

  return (
    <section className="stack">
      <h1>Activities</h1>
      <ul className="list">
        {activities.map((a) => (
          <li key={a.id} className="card">
            <h3>
              <Link to={`/activities/${a.id}`}>{a.name}</Link>
            </h3>
            <p>{a.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
