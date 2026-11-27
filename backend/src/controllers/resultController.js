const Result = require("../models/resultModel");
const Subject = require("../models/subjectModel");
const Student = require("../models/studentModel");
const Teacher = require("../models/teacherModel");



const addResult = async (req, res) => {
    try {
        const {
            studentId,
            subjectId,
            semester,
            examType,
            marksObtained,
            maxMarks,
            academicYear
        } = req.body;

        if (
            !studentId ||
            !subjectId ||
            !semester ||
            !examType ||
            marksObtained === undefined ||
            maxMarks === undefined ||
            !academicYear
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Find student
        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
console.log("Authenticated user:", req.user);
        // Find teacher
        const teacher = await Teacher.findById(req.user.id);

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        // Check teacher assignment
        const subject = await Subject.findOne({
            _id: subjectId,
            assignedTeacher: teacher._id
        });

        if (!subject) {
            return res.status(403).json({
                message: "You are not assigned to this subject"
            });
        }

        // Validate marks
        if (
            marksObtained < 0 ||
            maxMarks <= 0 ||
            marksObtained > maxMarks
        ) {
            return res.status(400).json({
                message: "Invalid marks"
            });
        }

        // Check duplicate result
        const existingResult = await Result.findOne({
            student: studentId,
            subject: subjectId,
            semester,
            examType,
            academicYear
        });

        if (existingResult) {
            return res.status(409).json({
                message: "Result already exists for this student"
            });
        }

        // Create result
        const result = await Result.create({
            student: studentId,
            subject: subjectId,
            semester,
            examType,
            marksObtained,
            maxMarks,
            academicYear
        });

        return res.status(201).json({
            message: "Result added successfully",
            result
        });

    } catch (error) {
        console.error("Add result error:", error);

        return res.status(500).json({
            message: "Failed to add result",
            error: error.message
        });
    }
};

const getStudentResults = async (req, res) => {
    try {
        const studentId = req.user.id;

        const results = await Result.find({
            student: studentId,
            isPublished: true
        })
        .populate("subject", "subjectCode subjectName credits")
        .sort({ semester: 1 });

        return res.status(200).json({
            message: "Student results fetched successfully",
            totalResults: results.length,
            results
        });

    } catch (error) {
        console.error("Get student results error:", error);

        return res.status(500).json({
            message: "Failed to fetch student results"
        });
    }
};



// Publish or unpublish a result (Admin only)
const publishResult = async (req, res) => {
    try {
        const { resultId } = req.params;
        const { isPublished } = req.body;

        if (typeof isPublished !== "boolean") {
            return res.status(400).json({
                message: "isPublished must be true or false"
            });
        }

        const result = await Result.findByIdAndUpdate(
            resultId,
            { isPublished },
            { new: true, runValidators: true }
        );

        if (!result) {
            return res.status(404).json({
                message: "Result not found"
            });
        }

        return res.status(200).json({
            message: isPublished
                ? "Result published successfully"
                : "Result unpublished successfully",
            result
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid result ID"
            });
        }

        return res.status(500).json({
            message: "Failed to update result publication status",
            error: error.message
        });
    }
};
const getTeacherResults = async (req, res) => {
    try {
        const teacherId = req.user.id;

        // Find subjects assigned to this teacher
        const subjects = await Subject.find({
            assignedTeacher: teacherId
        }).select("_id");

        const subjectIds = subjects.map(subject => subject._id);

        // Find results for those subjects
        const results = await Result.find({
            subject: { $in: subjectIds }
        })
            .populate("student", "studentId name email")
            .populate("subject", "subjectCode subjectName")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Teacher results fetched successfully",
            totalResults: results.length,
            results
        });

    } catch (error) {
        console.error("Get teacher results error:", error);

        return res.status(500).json({
            message: "Failed to fetch teacher results",
            error: error.message
        });
    }
};


// ADMIN: GET ALL RESULTS
const getAllResults = async (req, res) => {
    try {
        const results = await Result.find()
            .populate("student", "studentId name email")
            .populate("subject", "subjectCode subjectName")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "All results fetched successfully",
            results
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch results",
            error: error.message
        });
    }
};

module.exports = { addResult, getStudentResults,publishResult,getTeacherResults,getAllResults };