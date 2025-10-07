// src/activities/ActivityList.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function ActivityList({ activities /*, syncActivities*/ }) {
  return (
    <ul>
      {activities.map((activity) => (
        <ActivityListItem key={activity.id} activity={activity} />
      ))}
    </ul>
  );
}

function ActivityListItem({ activity }) {
  const { token } = useAuth(); // you might use this to conditionally show things later

  return (
    <li>
      <h3>
        <Link to={`/activities/${activity.id}`}>{activity.name}</Link>
      </h3>
      <p>{activity.description}</p>
      {/* Delete button now lives on the single-activity page per rubric */}
      {token ? null : null}
    </li>
  );
}
