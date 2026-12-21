// Progress for TODAY: completed vs total sessions + total minutes completed
export default function ProgressSummary({ todaySessions }) {
  const total = todaySessions.length;
  const done = todaySessions.filter((s) => s.status === "Completed");
  const minutes = done.reduce((sum, s) => sum + s.duration, 0);
  const percent = total === 0 ? 0 : Math.round((done.length / total) * 100);

  return (
    <div className="card progress">
      <h2>Today's Progress</h2>
      <p>
        <strong>{done.length}</strong> of <strong>{total}</strong> sessions completed
      </p>
      <div className="bar"><div className="fill" style={{ width: `${percent}%` }} /></div>
      <p className="meta">{percent}% done · {minutes} minutes studied</p>
    </div>
  );
}
