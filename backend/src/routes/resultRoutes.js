const express = require("express");
const router = express.Router();

const {
    addResult,
    getStudentResults,
    publishResult,
    getTeacherResults
} = require("../controllers/resultController.js");

const teacherAuthMiddleware = require("../middleware/teacherAuthMiddleware.js");
const studentAuthMiddleware = require("../middleware/studentAuthMiddleware.js");

router.post("/add", teacherAuthMiddleware, addResult);

// Teacher: view results entered for assigned subjects
router.get("/teacher", teacherAuthMiddleware, getTeacherResults);

// Student: view published results
router.get("/my-results", studentAuthMiddleware, getStudentResults);

module.exports = router;