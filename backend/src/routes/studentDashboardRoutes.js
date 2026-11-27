const express = require("express");
const router = express.Router();

const studentAuthMiddleware = require("../middleware/studentAuthMiddleware");

const {
    getStudentDashboard
} = require("../controllers/studentDashboardController");

router.get("/", studentAuthMiddleware, getStudentDashboard);

module.exports = router;
