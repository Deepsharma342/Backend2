const express = require("express");
const router = express.Router();

const {
    markAttendance,
    getStudentsForSubject,
    getAttendanceReport
} = require("../controllers/attendanceController");

const teacherAuthMiddleware = require("../middleware/teacherAuthMiddleware");

// Get students for assigned subject
router.get("/students", teacherAuthMiddleware, getStudentsForSubject);

// Mark attendance
router.post("/mark", teacherAuthMiddleware, markAttendance);
router.get("/report", teacherAuthMiddleware, getAttendanceReport);

module.exports = router;
