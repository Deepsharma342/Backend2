
const Teacher = require('../models/teacherModel.js');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// REGISTER TEACHER
async function registerTeacher(req, res) {
    try {
        const { id, name, department, email, password } = req.body;

        if (!id || !name || !department || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const existingTeacher = await Teacher.findOne({
            $or: [{ id }, { email }]
        });

        if (existingTeacher) {
            return res.status(409).json({
                message: 'Teacher already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const teacher = await Teacher.create({
            id,
            name,
            department,
            email,
            password: hashedPassword
        });

        const token = jwt.sign(
            {
                id: teacher._id,
                teacherId: teacher.id,
                role: "teacher"
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("teacherToken", token, {
            httpOnly: true,
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            secure: process.env.NODE_ENV === "production"
        });

        return res.status(201).json({
            message: "Teacher registered successfully",
            teacher: {
                id: teacher.id,
                name: teacher.name,
                department: teacher.department,
                email: teacher.email
            }
        });

    } catch (error) {
        console.error("Registration error:", error.message);

        return res.status(500).json({
            message: "Registration failed"
        });
    }
}

// LOGIN TEACHER
async function loginTeacher(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const teacher = await Teacher.findOne({ email });

        if (!teacher) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            teacher.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            {
                id: teacher._id,
                teacherId: teacher.id,
                role: "teacher"
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("teacherToken", token, {
            httpOnly: true,
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            secure: process.env.NODE_ENV === "production"
        });

        return res.status(200).json({
            message: 'Login successful',
            teacher: {
                id: teacher.id,
                name: teacher.name,
                department: teacher.department,
                email: teacher.email
            }
        });

    } catch (error) {
        console.error('Login error:', error.message);

        return res.status(500).json({
            message: 'Login failed'
        });
    }
}

// LOGOUT TEACHER
async function logoutTeacher(req, res) {
    res.clearCookie("teacherToken", {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        secure: process.env.NODE_ENV === "production"
    });

    return res.status(200).json({
        message: "Teacher logged out successfully"
    });
}

module.exports = {
    registerTeacher,
    loginTeacher,
    logoutTeacher
};
