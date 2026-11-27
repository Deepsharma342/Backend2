const express = require("express");

const teacherAuthMiddleware = require("../middleware/teacherAuthMiddleware.js");

const {
    getTeacherDashboard,
    getTeacherSubjects
} = require("../controllers/teacherDashboardController.js");

const {
    registerTeacher,
    loginTeacher,
    logoutTeacher
} = require("../controllers/userController.js");

const router = express.Router();

router.post("/register", registerTeacher);
router.post("/login", loginTeacher);
router.post("/logout", logoutTeacher);

router.get("/profile", teacherAuthMiddleware, (req, res) => {
    res.status(200).json({
        message: "Protected route accessed successfully",
        teacher: req.user
    });
});

router.get("/dashboard", teacherAuthMiddleware, getTeacherDashboard);
router.get("/subjects", teacherAuthMiddleware, getTeacherSubjects);

module.exports = router;