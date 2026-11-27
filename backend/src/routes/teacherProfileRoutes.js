
const express = require("express");
const router = express.Router();

const {
    getTeacherProfile
} = require("../controllers/teacherProfileController");

const teacherAuthMiddleware = require("../middleware/teacherAuthMiddleware");

// GET teacher's own profile
router.get("/profile", teacherAuthMiddleware, getTeacherProfile);

module.exports = router;
