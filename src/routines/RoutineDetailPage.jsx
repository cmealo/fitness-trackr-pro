import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const BASE = "https://fitnesstrac-kr.herokuapp.com/api";

export default function RoutineDetailPage() {
  const { id } = useParams();
  const routineId = Number(id);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // data
  const [routines, setRoutines] = useState([]);
  const [activities, setActivities] = useState([]);

  // load-state
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  // add-set form
  const [activityId, setActivityId] = useState("");
  const [count, setCount] = useState(8);
  const [addSetError, setAddSetError] = useState("");
  const [adding, setAdding] = useState(false);

  // delete routine
  const [deletingRoutine, setDeletingRoutine] = useState(false);
  const [deleteRoutineError, setDeleteRoutineError] = useState("");

  // delete set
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
      if (!rRes.ok || !aRes.ok) throw new Error("Failed to load data");
      const [rData, aData] = await Promise.all([rRes.json(), aRes.json()]);
      setRoutines(rData);
      setActivities(aData);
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

  async function onAddSet(e) {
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
      setAddSetError("");
      await load(); // refresh sets
    } catch (e) {
      setAddSetError(e.message || "Add set failed");
    } finally {
      setAdding(false);
    }
  }

  async function onDeleteSet(setId) {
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
      // simple alert for per-row error; keeps UI minimal
      alert(e.message || "Delete set failed");
    } finally {
      setDeletingSetId(null);
    }
  }

  async function onDeleteRoutine() {
    if (!token) return;
    setDeletingRoutine(true);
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
      setDeleteRoutineError(e.message || "Delete routine failed");
    } finally {
      setDeletingRoutine(false);
    }
  }

  if (loading) return <p>Loading…</p>;
  if (pageError) return <p className="error">{pageError}</p>;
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
          <button onClick={onDeleteRoutine} disabled={deletingRoutine}>
            Delete Routine
          </button>
          {deleteRoutineError && (
            <span className="error">{deleteRoutineError}</span>
          )}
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
                  onClick={() => onDeleteSet(s.id)}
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
        <form onSubmit={onAddSet} className="card">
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
          {addSetError && <p className="error">{addSetError}</p>}
        </form>
      )}
    </div>
  );
}
