const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    department: {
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
    assignedSubjects: [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject'
    }
]
});

const Teacher = mongoose.model('Teacher', teacherSchema);

module.exports = Teacher;