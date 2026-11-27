
const Course = require("../models/courseModel");
const Subject = require("../models/subjectModel");

// CREATE COURSE
const createCourse = async (req, res) => {
    try {
        const {
            courseCode,
            courseName,
            department,
            duration,
            totalSemesters
        } = req.body;

        if (
            !courseCode ||
            !courseName ||
            !department ||
            !duration ||
            !totalSemesters
        ) {
            return res.status(400).json({
                message: "All course fields are required"
            });
        }

        const existingCourse = await Course.findOne({ courseCode });

        if (existingCourse) {
            return res.status(409).json({
                message: "Course code already exists"
            });
        }

        const course = await Course.create({
            courseCode,
            courseName,
            department,
            duration,
            totalSemesters
        });

        return res.status(201).json({
            message: "Course created successfully",
            course
        });

    } catch (error) {
        return res.status(500).json({
            message: "Course creation failed",
            error: error.message
        });
    }
};


// UPDATE COURSE
const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        return res.status(200).json({
            message: "Course updated successfully",
            course
        });

    } catch (error) {
        return res.status(500).json({
            message: "Course update failed",
            error: error.message
        });
    }
};


// DELETE COURSE
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const linkedSubjects = await Subject.countDocuments({
            course: course._id
        });

        if (linkedSubjects > 0) {
            return res.status(400).json({
                message: "Delete course subjects before deleting this course"
            });
        }

        await Course.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: "Course deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Course deletion failed",
            error: error.message
        });
    }
};


// CREATE SUBJECT
const createSubject = async (req, res) => {
    try {
        const {
            subjectCode,
            subjectName,
            course,
            semester,
            credits
        } = req.body;

        if (
            !subjectCode ||
            !subjectName ||
            !course ||
            !semester ||
            credits === undefined
        ) {
            return res.status(400).json({
                message: "All subject fields are required"
            });
        }

        const existingSubject = await Subject.findOne({ subjectCode });

        if (existingSubject) {
            return res.status(409).json({
                message: "Subject code already exists"
            });
        }

        const courseExists = await Course.findById(course);

        if (!courseExists) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const subject = await Subject.create({
            subjectCode,
            subjectName,
            course,
            semester,
            credits
        });

        return res.status(201).json({
            message: "Subject created successfully",
            subject
        });

    } catch (error) {
        return res.status(500).json({
            message: "Subject creation failed",
            error: error.message
        });
    }
};


// UPDATE SUBJECT
const updateSubject = async (req, res) => {
    try {
        const subject = await Subject.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!subject) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        return res.status(200).json({
            message: "Subject updated successfully",
            subject
        });

    } catch (error) {
        return res.status(500).json({
            message: "Subject update failed",
            error: error.message
        });
    }
};


// DELETE SUBJECT
const deleteSubject = async (req, res) => {
    try {
        const subject = await Subject.findById(req.params.id);

        if (!subject) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        await Subject.findByIdAndDelete(req.params.id);

        // Remove subject from teacher's assignedSubjects
        if (subject.assignedTeacher) {
            const Teacher = require("../models/teacherModel");

            await Teacher.findByIdAndUpdate(
                subject.assignedTeacher,
                {
                    $pull: {
                        assignedSubjects: subject._id
                    }
                }
            );
        }

        return res.status(200).json({
            message: "Subject deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Subject deletion failed",
            error: error.message
        });
    }
};


module.exports = {
    createCourse,
    updateCourse,
    deleteCourse,
    createSubject,
    updateSubject,
    deleteSubject
};
