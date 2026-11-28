
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ProtectedRoute from "./routes/ProtectedRoute";

import AdminLayout from "./layouts/AdminLayout";
import TeacherLayout from "./layouts/TeacherLayout";
import StudentLayout from "./layouts/StudentLayout";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminStudents from "./pages/admin/Students";
import AdminTeachers from "./pages/admin/Teachers";
import AdminCourses from "./pages/admin/Courses";
import AdminSubjects from "./pages/admin/Subjects";
import AssignSubjects from "./pages/admin/AssignSubjects";
import AdminAttendance from "./pages/admin/Attendance";
import AdminResults from "./pages/admin/Results";

// Teacher pages
import TeacherDashboard from "./pages/teacher/Dashboard";
import TeacherSubjects from "./pages/teacher/Subjects";
import TeacherAttendance from "./pages/teacher/Attendance";
import TeacherAddResults from "./pages/teacher/AddResults";
import TeacherResults from "./pages/teacher/Results";

// Student pages
import Profile from "./pages/student/Profile";
import Results from "./pages/student/Results";
import Attendance from "./pages/student/Attendance";
import StudentDashboard from "./pages/student/Dashboard";
import StudentSubjects from "./pages/student/Subjects";
import SubjectDetails from "./pages/student/SubjectDetails";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Admin routes */}
                <Route element={<ProtectedRoute allowedRole="admin" />}>
                    <Route element={<AdminLayout />}>
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/admin/students" element={<AdminStudents />} />
                        <Route path="/admin/teachers" element={<AdminTeachers />} />
                        <Route path="/admin/courses" element={<AdminCourses />} />
                        <Route path="/admin/subjects" element={<AdminSubjects />} />
                        <Route path="/admin/assign-subjects" element={<AssignSubjects />} />
                        <Route path="/admin/attendance" element={<AdminAttendance />} />
                        <Route path="/admin/results" element={<AdminResults />} />
                    </Route>
                </Route>

                {/* Teacher routes */}
                <Route element={<ProtectedRoute allowedRole="teacher" />}>
                    <Route element={<TeacherLayout />}>
                        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
                        <Route path="/teacher/subjects" element={<TeacherSubjects />} />
                        <Route path="/teacher/attendance" element={<TeacherAttendance />} />
                        <Route path="/teacher/results" element={<TeacherAddResults />} />
                        <Route path="/teacher/view-results" element={<TeacherResults />} />
                    </Route>
                </Route>

                {/* Student routes */}
                <Route element={<ProtectedRoute allowedRole="student" />}>
                    <Route element={<StudentLayout />}>
                        <Route path="/student/dashboard" element={<StudentDashboard />} />
                        <Route path="/student/subjects" element={<StudentSubjects />} />
                        <Route
                            path="/student/subjects/:subjectId"
                            element={<SubjectDetails />}
                        />
                        <Route path="/student/profile" element={<Profile />} />
                        <Route path="/student/results" element={<Results />} />
                        <Route path="/student/attendance" element={<Attendance />} />
                    </Route>
                </Route>

                {/* Unknown routes */}
                <Route path="*" element={<Navigate to="/login" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
