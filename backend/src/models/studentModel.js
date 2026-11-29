const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({

    studentId: {
        type: String,
        required: [true, "Student ID is required"],
        unique: true,
        trim: true,
        uppercase: true,
        match: [
            /^BCA\d{7}$/,
            "Student ID must follow the format BCA2026001"
        ],
        validate: {
            validator: function (value) {
                return value.slice(3, 7) === String(this.enrollmentYear);
            },
            message: "Student ID year must match enrollment year"
        }
    },

    name: {
        type: String,
        required: [true, "Student name is required"],
        trim: true
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true
    },

    password: {
        type: String,
        required: [true, "Password is required"]
    },

    department: {
        type: String,
        required: [true, "Department is required"],
        trim: true
    },

    semester: {
        type: Number,
        required: true,
        min: 1,
        max: 6,
        default: 1
    },

    enrollmentYear: {
        type: Number,
        required: true,
        min: 2000,
        max: 2100
    },

    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        default: null
    }

}, {
    timestamps: true
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
