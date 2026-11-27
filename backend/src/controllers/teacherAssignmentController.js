const Teacher = require('../models/teacherModel');
const Subject = require('../models/subjectModel');


async function assignSubjectToTeacher(req, res) {
    try {
        const { teacherId, subjectId } = req.body;

        if (!teacherId || !subjectId) {
            return res.status(400).json({
                message: "Teacher ID and Subject ID are required"
            });
        }

        const teacher = await Teacher.findById(teacherId);
        const subject = await Subject.findById(subjectId);

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        if (!subject) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        // Prevent duplicate assignment
        if (teacher.assignedSubjects.includes(subjectId)) {
            return res.status(409).json({
                message: "Subject already assigned to teacher"
            });
        }

        // Prevent assigning the same subject to another teacher
        if (subject.assignedTeacher) {
            return res.status(409).json({
                message: "Subject is already assigned to another teacher"
            });
        }

        // Update both documents
        teacher.assignedSubjects.push(subjectId);
        subject.assignedTeacher = teacherId;

        await teacher.save();
        await subject.save();

        return res.status(200).json({
            message: "Subject assigned to teacher successfully",
            teacherId: teacher._id,
            subjectId: subject._id
        });

    } catch (error) {
        console.error("Subject assignment error:", error.message);

        return res.status(500).json({
            message: "Failed to assign subject",
            error: error.message
        });
    }
}


// async function removeSubjectFromTeacher(req, res) {
//     try {
//         const { teacherId, subjectId } = req.body;

//         if (!teacherId || !subjectId) {
//             return res.status(400).json({
//                 message: 'Teacher ID and Subject ID are required'
//             });
//         }

//         const teacher = await Teacher.findById(teacherId);
//         const subject = await Subject.findById(subjectId);

//         if (!teacher) {
//             return res.status(404).json({
//                 message: 'Teacher not found'
//             });
//         }

//         if (!subject) {
//             return res.status(404).json({
//                 message: 'Subject not found'
//             });
//         }

//         if (!teacher.assignedSubjects.includes(subjectId)) {
//             return res.status(404).json({
//                 message: 'Subject not assigned to teacher'
//             });
//         }

//         teacher.assignedSubjects = teacher.assignedSubjects.filter(id => id.toString() !== subjectId.toString());
//         await teacher.save();

//         return res.status(200).json({
//             message: 'Subject removed from teacher successfully',
//             teacherId: teacher.id,
//             subjectId: subject._id
//         });

//     } catch (error) {
//         console.error('Subject removal error:', error.message);

//         return res.status(500).json({
//             message: 'Failed to remove subject'
//         });
//     }
// }


async function removeSubjectFromTeacher(req, res) {
    try {
        const { teacherId, subjectId } = req.body;

        if (!teacherId || !subjectId) {
            return res.status(400).json({
                message: "Teacher ID and Subject ID are required"
            });
        }

        const teacher = await Teacher.findById(teacherId);
        const subject = await Subject.findById(subjectId);

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        if (!subject) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        const isAssigned = teacher.assignedSubjects.some(
            id => id.toString() === subjectId.toString()
        );

        if (!isAssigned) {
            return res.status(404).json({
                message: "Subject not assigned to teacher"
            });
        }

        teacher.assignedSubjects = teacher.assignedSubjects.filter(
            id => id.toString() !== subjectId.toString()
        );

        subject.assignedTeacher = null;

        await teacher.save();
        await subject.save();

        return res.status(200).json({
            message: "Subject removed from teacher successfully",
            teacherId: teacher._id,
            subjectId: subject._id
        });

    } catch (error) {
        console.error("Subject removal error:", error.message);

        return res.status(500).json({
            message: "Failed to remove subject",
            error: error.message
        });
    }
}


module.exports = { assignSubjectToTeacher, removeSubjectFromTeacher };
