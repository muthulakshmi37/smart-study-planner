const express = require("express");
const c = require("../controllers/sessionController");
const protect = require("../middleware/auth");

const router = express.Router();
router.use(protect); // every study-session route needs a logged-in user

router.route("/").get(c.getSessions).post(c.createSession);
router.patch("/:id/status", c.updateStatus);
router.route("/:id").get(c.getSession).put(c.updateSession).delete(c.deleteSession);

module.exports = router;
