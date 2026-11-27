const express = require('express');

const {
    registerStudent,
    loginStudent,
    logoutStudent
} = require('../controllers/studentController.js');

const router = express.Router();

router.post('/register', registerStudent);
router.post('/login', loginStudent);
router.post('/logout', logoutStudent);


module.exports = router;
