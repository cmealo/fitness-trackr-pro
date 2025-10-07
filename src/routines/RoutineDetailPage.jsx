import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const BASE = "https://fitnesstrac-kr.herokuapp.com/api";

export default function RoutineDetailPage() {
  const { id } = useParams();
  const routineId = Number(id);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [routines, setRoutines] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activityId, setActivityId] = useState("");
  const [count, setCount] = useState(8);
  const [setError, setSetError] = useState("");
  const [adding, setAdding] = useState(false);

  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deletingSetId, setDeletingSetId] = useState(null);

  const routine = useMemo(
    () => routines.find((r) => r.id === routineId),
    [routines, routineId]
  );

  async function load() {
    try {
      setLoading(true);
      const [rRes, aRes] = await Promise.all([
        fetch(`${BASE}/routines`),
        fetch(`${BASE}/activities`),
      ]);
      if (!rRes.ok || !aRes.ok) throw new Error("Load failed");
      const [rData, aData] = await Promise.all([rRes.json(), aRes.json()]);
      setRoutines(rData);
      setActivities(aData);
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

  async function addSet(e) {
    e.preventDefault();
    if (!token) return;
    setAdding(true);
    try {
      const res = await fetch(`${BASE}/sets`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          routineId,
          activityId: Number(activityId),
          count: Number(count),
        }),
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        throw new Error(t || "Add set failed");
      }
      setActivityId("");
      setCount(8);
      setSetError("");
      await load();
    } catch (e) {
      setSetError(e.message || "Add set failed");
    } finally {
      setAdding(false);
    }
  }

  async function deleteSet(setId) {
    if (!token) return;
    setDeletingSetId(setId);
    try {
      const res = await fetch(`${BASE}/sets/${setId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        throw new Error(t || "Delete set failed");
      }
      await load();
    } catch (e) {
      alert(e.message || "Delete set failed");
    } finally {
      setDeletingSetId(null);
    }
  }

  async function deleteRoutine() {
    if (!token) return;
    setDeleting(true);
    try {
      const res = await fetch(`${BASE}/routines/${routineId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        throw new Error(t || "Delete routine failed");
      }
      navigate("/routines");
    } catch (e) {
      setDeleteError(e.message || "Delete routine failed");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <p>Loading…</p>;
  if (error) return <p className="error">{error}</p>;
  if (!routine) {
    return (
      <div className="stack">
        <p>Routine not found.</p>
        <Link to="/routines">← Back</Link>
      </div>
    );
  }

  return (
    <div className="stack">
      <Link to="/routines">← Back</Link>
      <h1>{routine.name}</h1>
      <p>
        <em>Goal:</em> {routine.goal}
      </p>
      <p>
        <em>By:</em> {routine.creatorName}
      </p>

      {token && (
        <div className="row gap">
          <button onClick={deleteRoutine} disabled={deleting}>
            Delete Routine
          </button>
          {deleteError && <span className="error">{deleteError}</span>}
        </div>
      )}

      <h2>Sets</h2>
      {routine.sets?.length ? (
        <ul className="list">
          {routine.sets.map((s) => (
            <li key={s.id} className="card row between">
              <div>
                <div>
                  <strong>Activity:</strong> {s.activityName}
                </div>
                <div>
                  <strong>Reps:</strong> {s.count}
                </div>
              </div>
              {token && (
                <button
                  onClick={() => deleteSet(s.id)}
                  disabled={deletingSetId === s.id}
                >
                  Delete Set
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No sets yet — add your first one below!</p>
      )}

      {token && (
        <form onSubmit={addSet} className="card">
          <h3>Add Set</h3>
          <label>
            Activity
            <select
              value={activityId}
              onChange={(e) => setActivityId(e.target.value)}
              required
            >
              <option value="" disabled>
                Select an activity…
              </option>
              {activities.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Reps
            <input
              type="number"
              min="1"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              required
            />
          </label>

          <button disabled={adding}>Add Set</button>
          {setError && <p className="error">{setError}</p>}
        </form>
      )}
    </div>
  );
}
