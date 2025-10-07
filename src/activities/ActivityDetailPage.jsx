import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

const BASE = "https://fitnesstrac-kr.herokuapp.com/api";

export default function ActivityDetailPage() {
  const { id } = useParams();
  const activityId = Number(id);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(`${BASE}/activities/${activityId}`);
        if (!res.ok) throw new Error("Failed to load activity");
        const data = await res.json();
        setActivity(data);
        setLoadError("");
      } catch (e) {
        setLoadError(e.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, [activityId]);

  async function handleDelete() {
    if (!token) return;
    setDeleting(true);
    try {
      const res = await fetch(`${BASE}/activities/${activityId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        throw new Error(t || "Delete failed");
      }
      navigate("/activities");
    } catch (e) {
      setDeleteError(e.message || "Delete failed");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <p>Loading…</p>;
  if (loadError) return <p className="error">{loadError}</p>;
  if (!activity) return <p>Activity not found.</p>;

  return (
    <div className="stack">
      <Link to="/activities">← Back to activities</Link>
      <h1>{activity.name}</h1>
      <p>{activity.description}</p>
      <p>
        <em>By:</em> {activity.creatorName}
      </p>

      {token && (
        <div className="row gap">
          <button onClick={handleDelete} disabled={deleting}>
            Delete Activity
          </button>
          {deleteError && <span className="error">{deleteError}</span>}
        </div>
      )}
    </div>
  );
}
