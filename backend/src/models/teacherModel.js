const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
    id: {
        type: String,
        required: [true, "Teacher ID is required"],
        unique: true,
        trim: true,
        uppercase: true,
        match: [
            /^TCS\d{3}$/,
            "Teacher ID must follow the format TCS101"
        ],
    },

    name: {
        type: String,
        required: [true, "Teacher name is required"],
        trim: true
    },

    department: {
        type: String,
        required: [true, "Department is required"],
        trim: true
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [
        /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
        "Please enter a valid Gmail address"
    ]
    },

    password: {
        type: String,
        required: [true, "Password is required"]
    },

    assignedSubjects: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Subject'
        }
    ]

}, {
    timestamps: true
});

const Teacher = mongoose.model('Teacher', teacherSchema);

module.exports = Teacher;
