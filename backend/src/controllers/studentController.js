const Student = require('../models/studentModel.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

async function registerStudent(req, res) {
    try {
        const {
            studentId,
            name,
            email,
            password,
            department,
            course,
            semester,
            enrollmentYear
        } = req.body;

        if (
            !studentId ||
            !name ||
            !email ||
            !password ||
            !department ||
            !course ||
            !semester ||
            !enrollmentYear
        ) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const existingStudent = await Student.findOne({
            $or: [{ studentId }, { email }]
        });

        if (existingStudent) {
            return res.status(409).json({
                message: 'Student already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            studentId,
            name,
            email,
            password: hashedPassword,
            department,
            course,
            semester,
            enrollmentYear
        });

        const token = jwt.sign(
            {
                id: student._id,
                studentId: student.studentId,
                role: "student"
            },
            process.env.JWT_SECRET
            
        );


res.cookie("studentToken", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production"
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
        console.error('Student registration error:', error.message);

        return res.status(500).json({
            message: 'Student registration failed'
        });
    }
}

async function loginStudent(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const student = await Student.findOne({ email });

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
            process.env.JWT_SECRET
        );

        res.cookie('studentToken', token, {
            httpOnly: true,
            sameSite: 'lax'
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
        sameSite: "lax",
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
