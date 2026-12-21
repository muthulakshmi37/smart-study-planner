
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { request } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { dateOnly, getLabel, todayString } from "../utils.js";
import SessionCard from "../components/SessionCard.jsx";
import ProgressSummary from "../components/ProgressSummary.jsx";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [now, setNow] = useState(new Date());

  const handleError = (err) => {
    if (err.status === 401) {
      logout();
      navigate("/login");
    } else {
      setError(err.message);
    }
  };

  const loadSessions = async () => {
    try {
      const data = await request("/sessions", {
        token: user.token,
      });
      setSessions(data);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  // Refresh clock every 30 seconds
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const toggleStatus = async (s) => {
    const status =
      s.status === "Completed" ? "Pending" : "Completed";

    try {
      const updated = await request(`/sessions/${s._id}/status`, {
        method: "PATCH",
        body: { status },
        token: user.token,
      });

      setSessions((prev) =>
        prev.map((x) => (x._id === updated._id ? updated : x))
      );
    } catch (err) {
      handleError(err);
    }
  };

  const deleteSession = async (s) => {
    if (!window.confirm(`Delete "${s.subject} - ${s.topic}"?`)) {
      return;
    }

    try {
      await request(`/sessions/${s._id}`, {
        method: "DELETE",
        token: user.token,
      });

      setSessions((prev) =>
        prev.filter((x) => x._id !== s._id)
      );
    } catch (err) {
      handleError(err);
    }
  };

  // Today's date
  const today = todayString(now);

  // Tomorrow's date
  const tomorrowDate = new Date(now);
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = todayString(tomorrowDate);

  // Today's sessions
  const todaySessions = sessions.filter(
    (s) => dateOnly(s.studyDate) === today
  );

  // Tomorrow's sessions
  const tomorrowSessions = sessions.filter(
    (s) => dateOnly(s.studyDate) === tomorrow
  );

  // Pending sessions from earlier days
  const overdueEarlier = sessions.filter(
    (s) =>
      dateOnly(s.studyDate) < today &&
      s.status === "Pending"
  );

  const dueNowCount = todaySessions.filter(
    (s) => getLabel(s, now) === "Due Now"
  ).length;

  if (loading) {
    return <p className="center">Loading...</p>;
  }

  return (
    <div className="container">

      <div className="page-head">
        <h1>Today's Study Plan</h1>
        <Link className="btn" to="/sessions/new">
          + Add Session
        </Link>
      </div>

      {error && <p className="error">{error}</p>}

      {dueNowCount > 0 && (
        <div className="alert">
          🔔 You have {dueNowCount} session(s) due now!
        </div>
      )}

      <ProgressSummary todaySessions={todaySessions} />

      {/* TODAY SECTION */}
      <h2 className="section">Today ({today})</h2>

      {todaySessions.length === 0 ? (
        <p className="empty">
          No sessions planned for today. Add one!
        </p>
      ) : (
        <div className="grid">
          {todaySessions.map((s) => (
            <SessionCard
              key={s._id}
              session={s}
              now={now}
              onToggle={toggleStatus}
              onDelete={deleteSession}
            />
          ))}
        </div>
      )}

      {/* TOMORROW SECTION */}
      <h2 className="section">Tomorrow ({tomorrow})</h2>

      {tomorrowSessions.length === 0 ? (
        <p className="empty">
          No sessions planned for tomorrow.
        </p>
      ) : (
        <div className="grid">
          {tomorrowSessions.map((s) => (
            <SessionCard
              key={s._id}
              session={s}
              now={now}
              onToggle={toggleStatus}
              onDelete={deleteSession}
            />
          ))}
        </div>
      )}

      {/* OVERDUE SECTION */}
      {overdueEarlier.length > 0 && (
        <>
          <h2 className="section">
            Overdue from earlier days
          </h2>

          <div className="grid">
            {overdueEarlier.map((s) => (
              <SessionCard
                key={s._id}
                session={s}
                now={now}
                onToggle={toggleStatus}
                onDelete={deleteSession}
              />
            ))}
          </div>
        </>
      )}

    </div>
  );
}
