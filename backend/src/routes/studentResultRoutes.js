const express = require("express");
const studentAuthMiddleware = require("../middleware/studentAuthMiddleware");
const router = express.Router();
const {
    getStudentResults
} = require("../controllers/resultController");


router.get("/my-results", studentAuthMiddleware, getStudentResults);

module.exports = router;