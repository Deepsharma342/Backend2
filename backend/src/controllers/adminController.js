
const Admin = require("../models/adminModel");
const Teacher = require("../models/teacherModel");
const Student = require("../models/studentModel");
const Course = require("../models/courseModel");
const Subject = require("../models/subjectModel");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER ADMIN - FIRST ADMIN SETUP
const registerAdmin = async (req, res) => {
    try {
        const setupKey = req.headers["x-admin-setup-key"];

        if (
            !process.env.ADMIN_SETUP_KEY ||
            setupKey !== process.env.ADMIN_SETUP_KEY
        ) {
            return res.status(403).json({
                message: "Unauthorized admin setup request"
            });
        }

        const adminCount = await Admin.countDocuments();

        if (adminCount > 0) {
            return res.status(403).json({
                message: "Admin setup is already completed"
            });
        }

        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await Admin.create({
            username,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "First admin registered successfully",
            admin: {
                id: admin._id,
                username: admin.username,
                email: admin.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Admin setup failed",
            error: error.message
        });
    }
};

// LOGIN ADMIN
const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: admin._id,
                role: "admin"
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            secure: process.env.NODE_ENV === "production",
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: "Admin login successful",
            admin: {
                id: admin._id,
                username: admin.username,
                email: admin.email
            }
        });

    } catch (error) {
        console.error("Admin login error:", error.message);

        return res.status(500).json({
            message: "Admin login failed"
        });
    }
};

// CREATE TEACHER BY ADMIN
const createTeacherByAdmin = async (req, res) => {
    try {
        const { id, name, department, email, password } = req.body;

        // 1. Required field validation
        if (!id || !name || !department || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 2. Teacher ID format validation
        const teacherIdRegex = /^TCS\d{3}$/;

        if (!teacherIdRegex.test(id)) {
            return res.status(400).json({
                message: "Invalid Teacher ID. Format must be TCS101, TCS102, etc."
            });
        }

// 3. Normalize email
const normalizedEmail = email.trim().toLowerCase();

// 4. Validate Gmail address
const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

if (!emailRegex.test(normalizedEmail)) {
    return res.status(400).json({
        message: "Please enter a valid Gmail address"
    });
}

        // 4. Check duplicate ID or email
        const existingTeacher = await Teacher.findOne({
            $or: [
                { id },
                { email: normalizedEmail }
            ]
        });

        if (existingTeacher) {
            return res.status(409).json({
                message: "Teacher ID or email already exists"
            });
        }

        // 5. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 6. Create teacher
        const teacher = await Teacher.create({
            id,
            name: name.trim(),
            department: department.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Teacher created successfully",
            teacher: {
                id: teacher.id,
                name: teacher.name,
                department: teacher.department,
                email: teacher.email
            }
        });

    } catch (error) {
        console.error("Create teacher error:", error.message);

        // Handle MongoDB duplicate key errors
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Teacher ID or email already exists"
            });
        }

        return res.status(500).json({
            message: "Unable to create teacher"
        });
    }
};

// ADMIN DASHBOARD
const adminDashboard = async (req, res) => {
    try {
        const admin = await Admin.findById(req.user.id)
            .select("-password");

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }

        const totalTeachers = await Teacher.countDocuments();
        const totalStudents = await Student.countDocuments();
        const totalCourses = await Course.countDocuments();
        const totalSubjects = await Subject.countDocuments();

        return res.status(200).json({
            message: "Admin dashboard",
            admin,
            statistics: {
                totalTeachers,
                totalStudents,
                totalCourses,
                totalSubjects
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Dashboard failed",
            error: error.message
        });
    }
};

// GET ALL TEACHERS
const getAllTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find()
            .select("-password")
            .populate("assignedSubjects");

        return res.status(200).json({
            count: teachers.length,
            teachers
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch teachers",
            error: error.message
        });
    }
};

// GET ALL STUDENTS
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find()
            .select("-password")
            .populate("course");

        return res.status(200).json({
            count: students.length,
            students
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch students",
            error: error.message
        });
    }
};

// GET ALL COURSES
const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();

        return res.status(200).json({
            count: courses.length,
            courses
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch courses",
            error: error.message
        });
    }
};

// GET ALL SUBJECTS
const getAllSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find()
            .populate("course")
            .populate("assignedTeacher", "name email");

        return res.status(200).json({
            count: subjects.length,
            subjects
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch subjects",
            error: error.message
        });
    }
};

// ADMIN LOGOUT
const logoutAdmin = async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        secure: process.env.NODE_ENV === "production"
    });

    return res.status(200).json({
        message: "Admin logged out successfully"
    });
};

module.exports = {
    registerAdmin,
    loginAdmin,
    createTeacherByAdmin,
    adminDashboard,
    getAllTeachers,
    getAllStudents,
    getAllCourses,
    getAllSubjects,
    logoutAdmin
};
