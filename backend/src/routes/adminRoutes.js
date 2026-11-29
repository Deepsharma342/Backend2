
const express = require("express");
const router = express.Router();

const {
    registerAdmin,
    loginAdmin,
    adminDashboard,
    createTeacherByAdmin,
    getAllTeachers,
    getAllStudents,
    getAllCourses,
    getAllSubjects,
    logoutAdmin
} = require("../controllers/adminController");

const {
    assignSubjectToTeacher,
    removeSubjectFromTeacher
} = require("../controllers/teacherAssignmentController");

const {
    createCourse,
    updateCourse,
    deleteCourse,
    createSubject,
    updateSubject,
    deleteSubject
} = require("../controllers/adminAcademicController");

const {
    publishResult,
    getAllResults
} = require("../controllers/resultController");

const authMiddleware = require("../middleware/authMiddleware");

const { getAdminAttendance } =
    require("../controllers/adminAttendanceController");

// Admin authorization
const adminOnly = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Admin access required"
        });
    }

    next();
};

// PUBLIC AUTH ROUTES
router.post("/setup", registerAdmin);
router.post("/login", loginAdmin);

// PROTECTED ADMIN ROUTES
router.use(authMiddleware);
router.use(adminOnly);

// Attendance
router.get("/attendance", getAdminAttendance);

// Dashboard
router.get("/dashboard", adminDashboard);

// Teacher management
router.get("/teachers", getAllTeachers);
router.post("/teachers", createTeacherByAdmin);

// Student management
router.get("/students", getAllStudents);

// Course management
router.get("/courses", getAllCourses);
router.post("/courses", createCourse);
router.put("/courses/:id", updateCourse);
router.delete("/courses/:id", deleteCourse);

// Subject management
router.get("/subjects", getAllSubjects);
router.post("/subjects", createSubject);
router.put("/subjects/:id", updateSubject);
router.delete("/subjects/:id", deleteSubject);

// Subject assignment
router.post("/assign-subject", assignSubjectToTeacher);
router.post("/remove-subject", removeSubjectFromTeacher);

// Result management
router.patch("/results/:resultId/publish", publishResult);
router.get("/results", getAllResults);

// Logout
router.post("/logout", logoutAdmin);

module.exports = router;
