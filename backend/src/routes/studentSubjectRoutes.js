
const express = require("express");
const router = express.Router();

const studentAuthMiddleware = require("../middleware/studentAuthMiddleware");

const {
    getStudentSubjectDetails
} = require("../controllers/studentDashboardController");

router.get("/:subjectId", studentAuthMiddleware, getStudentSubjectDetails);

module.exports = router;
