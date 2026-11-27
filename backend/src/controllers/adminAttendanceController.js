
const Attendance = require("../models/attendanceModel");

// GET ADMIN ATTENDANCE REPORT
const getAdminAttendance = async (req, res) => {
    try {
        const { subjectId, date } = req.query;

        // Build filters dynamically
        const filter = {};

        if (subjectId) {
            filter.subject = subjectId;
        }

        if (date) {
            filter.date = new Date(date);
        }

        const attendance = await Attendance.find(filter)
            .populate("student", "studentId name email")
            .populate({
                path: "subject",
                select: "subjectCode subjectName semester",
                populate: {
                    path: "assignedTeacher",
                    select: "id name email"
                }
            })
            .sort({ date: -1 });

        res.status(200).json({
            message: "Attendance records fetched successfully",
            totalRecords: attendance.length,
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching attendance records",
            error: error.message
        });
    }
};

module.exports = {
    getAdminAttendance
};
