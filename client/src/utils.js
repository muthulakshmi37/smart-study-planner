// Local date as YYYY-MM-DD (not UTC, so "today" matches the user's clock)
export function todayString(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export const dateOnly = (iso) => iso.slice(0, 10);

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

// Returns "Completed" | "Due Now" | "Overdue" | "Upcoming"
export function getLabel(session, now = new Date()) {
  if (session.status === "Completed") return "Completed";
  const day = dateOnly(session.studyDate);
  const today = todayString(now);
  if (day < today) return "Overdue";
  if (day > today) return "Upcoming";

  const nowMin = now.getHours() * 60 + now.getMinutes();
  const start = toMinutes(session.reminderTime);
  if (nowMin >= start + session.duration) return "Overdue"; // time slot has passed
  if (nowMin >= start) return "Due Now";
  return "Upcoming";
}
