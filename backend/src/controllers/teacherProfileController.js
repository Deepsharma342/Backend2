
const Teacher = require("../models/teacherModel");

// GET logged-in teacher profile
const getTeacherProfile = async (req, res) => {
    try {
        const teacherId = req.user.id;

        const teacher = await Teacher.findById(teacherId)
            .select("-password")
            .populate("assignedSubjects", "subjectCode subjectName semester credits");

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        return res.status(200).json({
            message: "Teacher profile fetched successfully",
            teacher
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch teacher profile",
            error: error.message
        });
    }
};

module.exports = {
    getTeacherProfile
};
