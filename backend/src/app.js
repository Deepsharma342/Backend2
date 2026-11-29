const cookieParser = require("cookie-parser");
const express = require("express");
const cors = require("cors");

const attendanceRoutes = require("./routes/attendanceRoutes");
const resultRoutes = require("./routes/resultRoutes");
const studentResultRoutes = require("./routes/studentResultRoutes");
const adminRoutes = require("./routes/adminRoutes");
const teacherProfileRoutes = require("./routes/teacherProfileRoutes");
const studentDashboardRoutes =
    require("./routes/studentDashboardRoutes");
const studentSubjectRoutes = require("./routes/studentSubjectRoutes"); 
const studentProfileRoutes = require("./routes/studentProfileRoutes");   

const app = express();

app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [
    "http://localhost:5173",
    "https://backend2-1-bg0s.onrender.com"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/teachers", teacherProfileRoutes);
app.use("/api/teachers", require("./routes/teacherRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/attendance", attendanceRoutes);
app.use("/api/results", resultRoutes);
app.use("/api/results", studentResultRoutes);
app.use("/api/students/dashboard", studentDashboardRoutes);
app.use("/api/students/subjects", studentSubjectRoutes);
app.use("/api/students/profile", studentProfileRoutes);

module.exports = app;
