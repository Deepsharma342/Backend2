
const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: true
    },
    semester: {
        type: Number,
        required: true
    },
    examType: {
        type: String,
        enum: ['Internal', 'External', 'Practical'],
        required: true
    },
    marksObtained: {
        type: Number,
        required: true,
        min: 0
    },
    maxMarks: {
        type: Number,
        required: true,
        min: 1
    },
    academicYear: {
        type: String,
        required: true
    },
    isPublished: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

resultSchema.index(
    { student: 1, subject: 1, semester: 1, examType: 1, academicYear: 1 },
    { unique: true }
);

const Result = mongoose.model('Result', resultSchema);

module.exports = Result;
