
const Student = require("../models/studentModel");
const Subject = require("../models/subjectModel");
const Attendance = require("../models/attendanceModel");
const Result = require("../models/resultModel");

// GET STUDENT DASHBOARD
const getStudentDashboard = async (req, res) => {
    try {
        const studentId = req.user.id;

        // Get student profile and course details
        const student = await Student.findById(studentId)
            .populate("course", "courseCode courseName");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Get subjects only if course is assigned
        const subjects = student.course
            ? await Subject.find({
                course: student.course._id,
                semester: student.semester
            }).select("subjectCode subjectName credits semester")
            : [];

        // Get attendance records
        const attendanceRecords = await Attendance.find({
            student: studentId
        });

        // Calculate attendance subject-wise
        const subjectAttendance = subjects.map(subject => {
            const records = attendanceRecords.filter(
                record =>
                    record.subject.toString() === subject._id.toString()
            );

            const totalClasses = new Set(
                records.map(record =>
                    record.date.toISOString().split("T")[0]
                )
            ).size;

            const attended = records.filter(
                record => record.status === "Present"
            ).length;

            const percentage = totalClasses > 0
                ? Number(((attended / totalClasses) * 100).toFixed(2))
                : 0;

            return {
                _id: subject._id,
                subjectId: subject._id,
                subjectCode: subject.subjectCode,
                subjectName: subject.subjectName,
                credits: subject.credits,
                semester: subject.semester,
                totalClasses,
                attended,
                attendancePercentage: percentage
            };
        });

        // Overall attendance
        const totalClasses = subjectAttendance.reduce(
            (sum, subject) => sum + subject.totalClasses, 0
        );

        const totalAttended = subjectAttendance.reduce(
            (sum, subject) => sum + subject.attended, 0
        );

        const overallAttendance = totalClasses > 0
            ? Number(((totalAttended / totalClasses) * 100).toFixed(2))
            : 0;

        // Published results
        const publishedResults = await Result.countDocuments({
            student: studentId,
            isPublished: true
        });

        return res.status(200).json({
            message: "Student dashboard fetched successfully",

            student: {
                id: student.studentId,
                name: student.name,
                email: student.email,
                department: student.department,
                course: student.course || null,
                semester: student.semester,
                enrollmentYear: student.enrollmentYear
            },

            academicSummary: {
                totalSubjects: subjects.length,
                publishedResults
            },

            attendanceSummary: {
                totalClasses,
                attendedClasses: totalAttended,
                absentClasses: totalClasses - totalAttended,
                overallAttendance
            },

            subjects: subjectAttendance
        });

    } catch (error) {
        console.error("Student dashboard error:", error);

        return res.status(500).json({
            message: "Failed to fetch student dashboard",
            error: error.message
        });
    }
};


// GET STUDENT SUBJECT DETAILS
const getStudentSubjectDetails = async (req, res) => {
    try {
        const studentId = req.user.id;
        const { subjectId } = req.params;

        // Get student
        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Check whether course is assigned
        if (!student.course) {
            return res.status(409).json({
                message: "Your course has not been assigned yet. Please contact the administrator."
            });
        }

        // Get subject and assigned teacher
        const subject = await Subject.findById(subjectId)
            .populate("assignedTeacher", "id name email department")
            .populate("course", "courseCode courseName");

        if (!subject) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        // Verify subject belongs to student's course and semester
        if (
            !subject.course ||
            subject.course._id.toString() !== student.course.toString() ||
            subject.semester !== student.semester
        ) {
            return res.status(403).json({
                message: "This subject is not available for your semester"
            });
        }

        // Attendance history
        const attendance = await Attendance.find({
            student: studentId,
            subject: subjectId
        }).sort({ date: -1 });

        const totalClasses = attendance.length;

        const attended = attendance.filter(
            record => record.status === "Present"
        ).length;

        const absent = attendance.filter(
            record => record.status === "Absent"
        ).length;

        const attendancePercentage = totalClasses > 0
            ? Number(((attended / totalClasses) * 100).toFixed(2))
            : 0;

        // Published results for this subject
        const results = await Result.find({
            student: studentId,
            subject: subjectId,
            isPublished: true
        }).select("semester examType marksObtained maxMarks academicYear");

        return res.status(200).json({
            message: "Subject details fetched successfully",

            subject: {
                _id: subject._id,
                subjectId: subject._id,
                subjectCode: subject.subjectCode,
                subjectName: subject.subjectName,
                credits: subject.credits,
                semester: subject.semester,
                course: subject.course,
                teacher: subject.assignedTeacher
            },

            attendanceSummary: {
                totalClasses,
                attended,
                absent,
                attendancePercentage
            },

            attendanceHistory: attendance.map(record => ({
                date: record.date,
                status: record.status
            })),

            results
        });

    } catch (error) {
        console.error("Student subject details error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid subject ID"
            });
        }

        return res.status(500).json({
            message: "Failed to fetch subject details",
            error: error.message
        });
    }
};

module.exports = {
    getStudentDashboard,
    getStudentSubjectDetails
};
