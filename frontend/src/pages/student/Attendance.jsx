
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Attendance() {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const dashboardResponse = await API.get("/students/dashboard");

                const subjects = dashboardResponse.data.subjects || [];

                if (!subjects.length) {
                    setAttendance([]);
                    return;
                }

                // Get the MongoDB subject ID safely
                const validSubjects = subjects
                    .map((subject) => ({
                        ...subject,
                        subjectId:
                            subject._id ||
                            subject.id ||
                            subject.subject?._id
                    }))
                    .filter((subject) =>
                        /^[0-9a-fA-F]{24}$/.test(subject.subjectId || "")
                    );

                if (!validSubjects.length) {
                    throw new Error(
                        "No valid subject IDs found. Check the dashboard API response."
                    );
                }

                const responses = await Promise.all(
                    validSubjects.map((subject) =>
                        API.get(`/students/subjects/${subject.subjectId}`)
                    )
                );

                const attendanceData = responses.map((response, index) => ({
                    subject:
                        response.data.subject || validSubjects[index],
                    summary: response.data.attendanceSummary || {},
                    history: response.data.attendanceHistory || []
                }));

                setAttendance(attendanceData);

            } catch (err) {
                console.error("Attendance error:", err);

                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to load attendance."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAttendance();
    }, []);

    if (loading) {
        return <p className="p-6">Loading attendance...</p>;
    }

    if (error) {
        return <p className="p-6 text-blue-700">{error}</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                My Attendance
            </h1>

            <p className="mt-2 text-gray-600">
                View your attendance records subject-wise.
            </p>

            {attendance.length === 0 ? (
                <p className="mt-6 text-gray-600">
                    No subjects available.
                </p>
            ) : (
                attendance.map((item, index) => (
                    <div
                        key={item.subject?._id || index}
                        className="mt-6 border border-blue-100 rounded-lg p-5"
                    >
                        <h2 className="text-xl font-semibold text-blue-700">
                            {item.subject?.subjectCode} -{" "}
                            {item.subject?.subjectName}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
                            <div>
                                <p className="text-gray-600">Total Classes</p>
                                <h3 className="text-2xl font-bold">
                                    {item.summary.totalClasses ?? 0}
                                </h3>
                            </div>

                            <div>
                                <p className="text-gray-600">Attended</p>
                                <h3 className="text-2xl font-bold text-blue-700">
                                    {item.summary.attended ??
                                        item.summary.attendedClasses ?? 0}
                                </h3>
                            </div>

                            <div>
                                <p className="text-gray-600">Attendance</p>
                                <h3 className="text-2xl font-bold text-blue-700">
                                    {item.summary.attendancePercentage ??
                                        item.summary.percentage ?? 0}%
                                </h3>
                            </div>
                        </div>

                        <h3 className="font-semibold mt-6 mb-3">
                            Attendance History
                        </h3>

                        {item.history.length === 0 ? (
                            <p className="text-gray-600">
                                No attendance records available.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-blue-50">
                                            <th className="p-3 border">Date</th>
                                            <th className="p-3 border">Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {item.history.map((record, i) => (
                                            <tr key={record._id || i}>
                                                <td className="p-3 border">
                                                    {record.date
                                                        ? new Date(record.date).toLocaleDateString()
                                                        : "—"}
                                                </td>
                                                <td className="p-3 border">
                                                    {record.status || "—"}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}

export default Attendance;
