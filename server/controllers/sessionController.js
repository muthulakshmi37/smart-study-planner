const mongoose = require("mongoose");
const StudySession = require("../models/StudySession");

const handleError = (res, err) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: Object.values(err.errors)[0].message });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid id or value" });
  }
  console.error(err);
  return res.status(500).json({ message: "Server error" });
};

// Finds a session by id ONLY if it belongs to the logged-in user
const findOwn = (id, userId) => {
  if (!mongoose.isValidObjectId(id)) return null;
  return StudySession.findOne({ _id: id, user: userId });
};

// POST /api/sessions
exports.createSession = async (req, res) => {
  try {
    const { subject, topic, studyDate, duration, reminderTime, status } = req.body;
    const session = await StudySession.create({
      subject, topic, studyDate, duration, reminderTime, status,
      user: req.user._id,
    });
    res.status(201).json(session);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/sessions            -> all sessions of the user
// GET /api/sessions?date=YYYY-MM-DD -> sessions of that day
exports.getSessions = async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.date) {
      const start = new Date(req.query.date);
      if (isNaN(start)) return res.status(400).json({ message: "Invalid date" });
      const end = new Date(start);
      end.setUTCDate(end.getUTCDate() + 1);
      filter.studyDate = { $gte: start, $lt: end };
    }
    const sessions = await StudySession.find(filter).sort({ studyDate: 1, reminderTime: 1 });
    res.json(sessions);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/sessions/:id
exports.getSession = async (req, res) => {
  try {
    const session = await findOwn(req.params.id, req.user._id);
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) {
    handleError(res, err);
  }
};

// PUT /api/sessions/:id
exports.updateSession = async (req, res) => {
  try {
    const session = await findOwn(req.params.id, req.user._id);
    if (!session) return res.status(404).json({ message: "Session not found" });

    ["subject", "topic", "studyDate", "duration", "reminderTime", "status"].forEach((f) => {
      if (req.body[f] !== undefined) session[f] = req.body[f];
    });
    await session.save(); // runs validators
    res.json(session);
  } catch (err) {
    handleError(res, err);
  }
};

// PATCH /api/sessions/:id/status   body: { status: "Completed" | "Pending" }
exports.updateStatus = async (req, res) => {
  try {
    const session = await findOwn(req.params.id, req.user._id);
    if (!session) return res.status(404).json({ message: "Session not found" });
    session.status = req.body.status;
    await session.save();
    res.json(session);
  } catch (err) {
    handleError(res, err);
  }
};

// DELETE /api/sessions/:id
exports.deleteSession = async (req, res) => {
  try {
    const session = await findOwn(req.params.id, req.user._id);
    if (!session) return res.status(404).json({ message: "Session not found" });
    await session.deleteOne();
    res.json({ message: "Session deleted" });
  } catch (err) {
    handleError(res, err);
  }
};
