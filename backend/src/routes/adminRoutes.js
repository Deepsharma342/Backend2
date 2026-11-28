const express = require("express");
const router = express.Router();

const {
    registerAdmin,
    loginAdmin,
    adminDashboard,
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

const { publishResult,getAllResults } = require("../controllers/resultController");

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

// AUTH
// router.post("/register", registerAdmin);
// router.post("/login", loginAdmin);

// AUTH
router.post("/setup", registerAdmin);
router.post("/login", loginAdmin);

// PROTECTED ADMIN ROUTES
router.use(authMiddleware);
router.use(adminOnly);
router.get("/attendance", getAdminAttendance);
// Dashboard
router.get("/dashboard", adminDashboard);

// View records
router.get("/teachers", getAllTeachers);
router.get("/students", getAllStudents);
router.get("/courses", getAllCourses);
router.get("/subjects", getAllSubjects);

// Subject assignment
router.post("/assign-subject", assignSubjectToTeacher);
router.post("/remove-subject", removeSubjectFromTeacher);

// Course management
router.post("/courses", createCourse);
router.put("/courses/:id", updateCourse);
router.delete("/courses/:id", deleteCourse);

// Subject management
router.post("/subjects", createSubject);
router.put("/subjects/:id", updateSubject);
router.delete("/subjects/:id", deleteSubject);

// Result publish / unpublish
router.patch("/results/:resultId/publish", publishResult);
router.get("/results", getAllResults);

// Logout
router.post("/logout", logoutAdmin);

module.exports = router;
