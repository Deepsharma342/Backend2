
const Student = require("../models/studentModel");

// GET STUDENT PROFILE
const getStudentProfile = async (req, res) => {
    try {
        const studentId = req.user.id;

        const student = await Student.findById(studentId)
            .select("-password")
            .populate("course", "courseCode courseName");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student profile fetched successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching student profile",
            error: error.message
        });
    }
};

// UPDATE STUDENT PROFILE
const updateStudentProfile = async (req, res) => {
    try {
        const studentId = req.user.id;

        // Only allow these fields to be updated
        const allowedFields = ["name", "email", "phone", "address"];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const student = await Student.findByIdAndUpdate(
            studentId,
            updates,
            {
                new: true,
                runValidators: true
            }
        )
        .select("-password")
        .populate("course", "courseCode courseName");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student profile updated successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating student profile",
            error: error.message
        });
    }
};

module.exports = {
    getStudentProfile,
    updateStudentProfile
};
