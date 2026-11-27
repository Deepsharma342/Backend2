
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    studentId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    // course: {
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: 'Course',
    //     required: true
    // },
    semester: {
        type: Number,
        required: true,
        min: 1
    },
    enrollmentYear: {
        type: Number,
        required: true
    },
    course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course"
},
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
