
const Teacher = require("../models/teacherModel");

const getTeacherDashboard = async (req, res) => {
    try {
        const teacher = await Teacher.findById(req.user.id)
            .select("-password");

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        return res.status(200).json({
            message: "Teacher dashboard data fetched successfully",
            teacher: {
                id: teacher.id,
                name: teacher.name,
                department: teacher.department,
                email: teacher.email
            }
        });

    } catch (error) {
        console.error("Teacher dashboard error:", error.message);

        return res.status(500).json({
            message: "Failed to fetch teacher dashboard",
            error: error.message
        });
    }
};


const getTeacherSubjects = async (req, res) => {
    try {
        const teacher = await Teacher.findById(req.user.id)
            .populate({
                path: "assignedSubjects",
                select: "subjectCode subjectName credits semester course",
                populate: {
                    path: "course",
                    select: "courseCode courseName"
                }
            });

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        return res.status(200).json({
            message: "Assigned subjects fetched successfully",
            subjects: teacher.assignedSubjects || []
        });

    } catch (error) {
        console.error("Teacher subjects error:", error.message);

        return res.status(500).json({
            message: "Failed to fetch assigned subjects",
            error: error.message
        });
    }
};


module.exports = { getTeacherDashboard ,getTeacherSubjects};
