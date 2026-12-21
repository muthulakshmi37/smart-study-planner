import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { request } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { todayString } from "../utils.js";

const empty = {
  subject: "",
  topic: "",
  studyDate: todayString(),
  duration: "",
  reminderTime: "",
  status: "Pending",
};

// Used for both Add (/sessions/new) and Edit (/sessions/:id/edit)
export default function SessionForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const s = await request(`/sessions/${id}`, { token: user.token });
        setForm({
          subject: s.subject,
          topic: s.topic,
          studyDate: s.studyDate.slice(0, 10),
          duration: s.duration,
          reminderTime: s.reminderTime,
          status: s.status,
        });
      } catch (err) {
        if (err.status === 401) { logout(); navigate("/login"); }
        else setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.subject.trim()) return "Subject is required";
    if (!form.topic.trim()) return "Topic is required";
    if (!form.studyDate) return "Study date is required";
    if (!form.duration || Number(form.duration) <= 0) return "Duration must be greater than 0";
    if (!form.reminderTime) return "Reminder time is required";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const msg = validate();
    if (msg) return setError(msg);
    setError("");
    setSaving(true);
    try {
      await request(isEdit ? `/sessions/${id}` : "/sessions", {
        method: isEdit ? "PUT" : "POST",
        body: { ...form, duration: Number(form.duration) },
        token: user.token,
      });
      navigate("/");
    } catch (err) {
      if (err.status === 401) { logout(); navigate("/login"); }
      else setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="center">Loading...</p>;

  return (
    <div className="auth-wrap">
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h2>{isEdit ? "Edit Study Session" : "Add Study Session"}</h2>
        {error && <p className="error">{error}</p>}
        <label>Subject</label>
        <input name="subject" value={form.subject} onChange={handleChange} placeholder="e.g. Mathematics" />
        <label>Topic</label>
        <input name="topic" value={form.topic} onChange={handleChange} placeholder="e.g. Integration" />
        <label>Study Date</label>
        <input name="studyDate" type="date" value={form.studyDate} onChange={handleChange} />
        <label>Duration (minutes)</label>
        <input name="duration" type="number" min="1" value={form.duration} onChange={handleChange} />
        <label>Reminder Time</label>
        <input name="reminderTime" type="time" value={form.reminderTime} onChange={handleChange} />
        <label>Status</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Pending</option>
          <option>Completed</option>
        </select>
        <div className="row">
          <button className="btn" disabled={saving}>{saving ? "Saving..." : isEdit ? "Update" : "Add Session"}</button>
          <button type="button" className="btn outline" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
