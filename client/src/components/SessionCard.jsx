import { Link } from "react-router-dom";
import { getLabel } from "../utils.js";

export default function SessionCard({ session, now, onToggle, onDelete }) {
  const label = getLabel(session, now);
  const cls = label.toLowerCase().replace(" ", "-");

  return (
    <div className={`session-card ${cls}`}>
      <div className="session-top">
        <h3>{session.subject}</h3>
        <span className={`badge ${cls}`}>{label}</span>
      </div>
      <p className="topic">{session.topic}</p>
      <p className="meta">
        📅 {session.studyDate.slice(0, 10)} &nbsp; ⏰ {session.reminderTime} &nbsp; ⏱ {session.duration} min
      </p>
      <div className="actions">
        <button className="btn small" onClick={() => onToggle(session)}>
          {session.status === "Completed" ? "Mark Pending" : "Mark Completed"}
        </button>
        <Link className="btn small outline" to={`/sessions/${session._id}/edit`}>Edit</Link>
        <button className="btn small danger" onClick={() => onDelete(session)}>Delete</button>
      </div>
    </div>
  );
}
