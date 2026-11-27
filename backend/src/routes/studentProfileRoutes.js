const express = require("express");
const router = express.Router();

const studentAuthMiddleware = require("../middleware/studentAuthMiddleware");

const {
    getStudentProfile,
    updateStudentProfile
} = require("../controllers/studentProfileController");

// GET student profile
router.get("/", studentAuthMiddleware, getStudentProfile);

// UPDATE student profile
router.put("/", studentAuthMiddleware, updateStudentProfile);

module.exports = router;
