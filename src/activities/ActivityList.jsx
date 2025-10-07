import { Link } from "react-router-dom";

export default function ActivityList({ activities }) {
  return (
    <ul>
      {activities.map((a) => (
        <li key={a.id}>
          <h3>
            <Link to={`/activities/${a.id}`}>{a.name}</Link>
          </h3>
          <p>{a.description}</p>
        </li>
      ))}
    </ul>
  );
}
