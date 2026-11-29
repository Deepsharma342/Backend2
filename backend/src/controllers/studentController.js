
const Student = require('../models/studentModel.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// REGISTER STUDENT
async function registerStudent(req, res) {
    try {
        let {
            studentId,
            name,
            email,
            password,
            department,
            semester = 1,
            enrollmentYear
        } = req.body;

        // Check required fields
        if (
            !studentId ||
            !name ||
            !email ||
            !password ||
            !department ||
            !enrollmentYear
        ) {
            return res.status(400).json({
                message: 'All required fields must be provided'
            });
        }

        // Normalize inputs
        studentId = studentId.trim().toUpperCase();
        email = email.trim().toLowerCase();
        name = name.trim();
        department = department.trim();

        // Validate Student ID format
        const studentIdRegex = /^BCA\d{7}$/;

        if (!studentIdRegex.test(studentId)) {
            return res.status(400).json({
                message: 'Invalid Student ID. Format must be BCA2026001'
            });
        }

        // Validate enrollment year
        enrollmentYear = Number(enrollmentYear);

        if (
            !Number.isInteger(enrollmentYear) ||
            enrollmentYear !== Number(studentId.slice(3, 7))
        ) {
            return res.status(400).json({
                message: 'Enrollment year must match the Student ID'
            });
        }

        // Validate semester
        semester = Number(semester);

        if (
            !Number.isInteger(semester) ||
            semester < 1 ||
            semester > 6
        ) {
            return res.status(400).json({
                message: 'Semester must be between 1 and 6'
            });
        }

        // Validate password
        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must contain at least 6 characters'
            });
        }

        // Check duplicate Student ID or Email
        const existingStudent = await Student.findOne({
            $or: [
                { studentId },
                { email }
            ]
        });

        if (existingStudent) {
            return res.status(409).json({
                message: 'Student ID or email already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create student
        const student = await Student.create({
            studentId,
            name,
            email,
            password: hashedPassword,
            department,
            semester,
            enrollmentYear
            // Course will be assigned later by Admin
        });

        // Generate JWT
        const token = jwt.sign(
            {
                id: student._id,
                studentId: student.studentId,
                role: "student"
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // Set authentication cookie
        res.cookie("studentToken", token, {
            httpOnly: true,
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            secure: process.env.NODE_ENV === "production",
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(201).json({
            message: 'Student registered successfully',
            student: {
                id: student._id,
                studentId: student.studentId,
                name: student.name,
                email: student.email,
                department: student.department,
                course: student.course,
                semester: student.semester,
                enrollmentYear: student.enrollmentYear
            }
        });

    } catch (error) {
        console.error('Student registration error:', error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Student ID or email already exists'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: 'Student registration failed'
        });
    }
}

// LOGIN STUDENT
async function loginStudent(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const student = await Student.findOne({
            email: email.trim().toLowerCase()
        });

        if (!student) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            student.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            {
                id: student._id,
                studentId: student.studentId,
                role: "student"
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("studentToken", token, {
            httpOnly: true,
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            secure: process.env.NODE_ENV === "production",
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: 'Student login successful',
            student: {
                id: student._id,
                studentId: student.studentId,
                name: student.name,
                email: student.email,
                department: student.department,
                course: student.course,
                semester: student.semester,
                enrollmentYear: student.enrollmentYear
            }
        });

    } catch (error) {
        console.error('Student login error:', error.message);

        return res.status(500).json({
            message: 'Student login failed'
        });
    }
}

// LOGOUT STUDENT
async function logoutStudent(req, res) {
    res.clearCookie("studentToken", {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        secure: process.env.NODE_ENV === "production"
    });

    return res.status(200).json({
        message: "Student logged out successfully"
    });
}

module.exports = {
    registerStudent,
    loginStudent,
    logoutStudent
};
