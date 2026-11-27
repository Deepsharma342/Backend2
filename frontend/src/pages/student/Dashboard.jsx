import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await API.get("/students/dashboard");
                console.log("Dashboard API:", response.data);
                setDashboard(response.data.dashboard || response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load dashboard."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) return <p className="p-6">Loading dashboard...</p>;
    if (error) return <p className="p-6 text-blue-700">{error}</p>;

    const data = dashboard;
    const student = data?.student;
    const subjects = data?.subjects || [];

    const attendance = data?.attendanceSummary || {};
    const academic = data?.academicSummary || {};

    const attendancePercentage =
        attendance.attendancePercentage ??
        attendance.overallAttendance ??
        (attendance.totalClasses > 0
            ? Math.round(
                (attendance.attendedClasses / attendance.totalClasses) * 100
              )
            : 0);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Student Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
                Welcome, {student?.name || "Student"}!
            </p>

            {/* Student Information */}
            <div className="mt-6 border border-blue-100 rounded-lg p-5">
                <h2 className="text-xl font-semibold text-blue-700">
                    Student Information
                </h2>

                <p className="mt-3">
                    <strong>Name:</strong> {student?.name || "—"}
                </p>

                <p className="mt-2">
                    <strong>Student ID:</strong> {student?.id || "—"}
                </p>

                <p className="mt-2">
                    <strong>Course:</strong>{" "}
                    {student?.course?.courseCode ||
                        data?.course?.courseCode || "—"}
                </p>

                <p className="mt-2">
                    <strong>Semester:</strong>{" "}
                    {student?.semester ?? data?.semester ?? "—"}
                </p>
            </div>

            {/* Dashboard Statistics */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-blue-100 rounded-lg p-5">
                    <p className="text-gray-600">Total Subjects</p>
                    <h2 className="text-2xl font-bold text-blue-700 mt-2">
                        {academic.totalSubjects ?? subjects.length}
                    </h2>
                </div>

                <div className="border border-blue-100 rounded-lg p-5">
                    <p className="text-gray-600">Attendance</p>
                    <h2 className="text-2xl font-bold text-blue-700 mt-2">
                        {attendancePercentage}%
                    </h2>
                </div>

                <div className="border border-blue-100 rounded-lg p-5">
                    <p className="text-gray-600">Published Results</p>
                    <h2 className="text-2xl font-bold text-blue-700 mt-2">
                        {academic.publishedResults ?? 0}
                    </h2>
                </div>
            </div>

            {/* Subjects */}
            <div className="mt-8">
                <h2 className="text-xl font-semibold text-blue-700 mb-4">
                    My Subjects
                </h2>

                {subjects.length === 0 ? (
                    <p className="text-gray-600">No subjects available.</p>
                ) : (
                    <div className="border border-blue-100 rounded-lg overflow-hidden">
                        {subjects.map((subject, index) => (
                            <div
                                key={subject._id || index}
                                className="p-4 border-b border-blue-100 last:border-b-0"
                            >
                                <p className="font-medium">
                                    {subject.subjectCode} - {subject.subjectName}
                                </p>

                                <p className="text-sm text-gray-600 mt-1">
                                    Credits: {subject.credits ?? "—"}
                                </p>
                                <button
    onClick={() => navigate(`/student/subjects/${subject._id}`)}
    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
>
    View Details
</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
