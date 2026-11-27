
const Attendance = require("../models/attendanceModel");
const Subject = require("../models/subjectModel");
const Student = require("../models/studentModel");

// Mark attendance for multiple students
const markAttendance = async (req, res) => {
    try {
        const { subjectId, date, attendance } = req.body;
        const teacherId = req.user.id;

        // Validate required fields
        if (
            !subjectId ||
            !date ||
            !Array.isArray(attendance) ||
            attendance.length === 0
        ) {
            return res.status(400).json({
                message: "subjectId, date and attendance array are required"
            });
        }

        // Validate date
        const attendanceDate = new Date(date);

        if (isNaN(attendanceDate.getTime())) {
            return res.status(400).json({
                message: "Invalid attendance date"
            });
        }

        // Check whether this subject belongs to this teacher
        const subject = await Subject.findOne({
            _id: subjectId,
            assignedTeacher: teacherId
        });

        if (!subject) {
            return res.status(403).json({
                message: "You are not assigned to this subject"
            });
        }

        // Check duplicate students in request
        const studentIds = attendance.map(entry => entry.studentId);

        if (new Set(studentIds).size !== studentIds.length) {
            return res.status(400).json({
                message: "Duplicate student IDs found in attendance"
            });
        }

        // Validate attendance entries and students
        for (const entry of attendance) {
            if (
                !entry.studentId ||
                !["Present", "Absent"].includes(entry.status)
            ) {
                return res.status(400).json({
                    message: "Each entry requires studentId and valid status"
                });
            }

            const student = await Student.findById(entry.studentId);

            if (!student) {
                return res.status(404).json({
                    message: `Student ${entry.studentId} not found`
                });
            }
        }

        // Insert or update attendance
        const operations = attendance.map(entry => ({
            updateOne: {
                filter: {
                    student: entry.studentId,
                    subject: subjectId,
                    date: attendanceDate
                },
                update: {
                    $set: {
                        student: entry.studentId,
                        teacher: teacherId,
                        subject: subjectId,
                        date: attendanceDate,
                        status: entry.status
                    }
                },
                upsert: true
            }
        }));

        const result = await Attendance.bulkWrite(operations);

        return res.status(200).json({
            message: "Attendance marked successfully",
            totalStudents: attendance.length,
            inserted: result.upsertedCount,
            updated: result.modifiedCount
        });

    } catch (error) {
        console.error("Mark attendance error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid subject or student ID"
            });
        }

        return res.status(500).json({
            message: "Failed to mark attendance",
            error: error.message
        });
    }
};


const getStudentsForSubject = async (req, res) => {
    try {
        const { subjectId } = req.query;
        const teacherId = req.user.id;

        if (!subjectId) {
            return res.status(400).json({
                message: "subjectId is required"
            });
        }

        // Verify subject belongs to logged-in teacher
        const subject = await Subject.findOne({
            _id: subjectId,
            assignedTeacher: teacherId
        });

        if (!subject) {
            return res.status(403).json({
                message: "You are not assigned to this subject"
            });
        }

        // Find students enrolled in this subject's course and semester
        const students = await Student.find({
            course: subject.course,
            semester: subject.semester
        }).select("_id studentId name email");

        return res.status(200).json({
            message: "Students fetched successfully",
            subject: subject.subjectName,
            semester: subject.semester,
            totalStudents: students.length,
            students
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch students",
            error: error.message
        });
    }
};


const getAttendanceReport = async (req, res) => {
    try {
        const { subjectId } = req.query;
        const teacherId = req.user.id;

        if (!subjectId) {
            return res.status(400).json({
                message: "subjectId is required"
            });
        }

        // Verify subject belongs to teacher
        const subject = await Subject.findOne({
            _id: subjectId,
            assignedTeacher: teacherId
        });

        if (!subject) {
            return res.status(403).json({
                message: "You are not assigned to this subject"
            });
        }

        // Get students enrolled in this course and semester
        const students = await Student.find({
            course: subject.course,
            semester: subject.semester
        }).select("_id studentId name");

        // Fetch attendance records for this subject
        const records = await Attendance.find({
            subject: subjectId
        }).select("student date status");

        // Count distinct class dates
        const classDates = new Set(
            records.map(record => record.date.toISOString().split("T")[0])
        );

        const totalClasses = classDates.size;

        // Generate report for each student
        const report = students.map(student => {
            const studentRecords = records.filter(
                record => record.student.toString() === student._id.toString()
            );

            const attended = studentRecords.filter(
                record => record.status === "Present"
            ).length;

            const absent = studentRecords.filter(
                record => record.status === "Absent"
            ).length;

            const percentage = totalClasses > 0
                ? Number(((attended / totalClasses) * 100).toFixed(2))
                : 0;

            return {
                studentId: student.studentId,
                name: student.name,
                totalClasses,
                attended,
                absent,
                attendancePercentage: percentage,
                below75Percent: percentage < 75
            };
        });

        return res.status(200).json({
            message: "Attendance report fetched successfully",
            subject: subject.subjectName,
            semester: subject.semester,
            totalClasses,
            totalStudents: report.length,
            report
        });

    } catch (error) {
        console.error("Attendance report error:", error);

        return res.status(500).json({
            message: "Failed to fetch attendance report",
            error: error.message
        });
    }
};



module.exports = { markAttendance, getStudentsForSubject, getAttendanceReport };
