import { useEffect, useState } from "react";
import API from "../../api/axios";

function Attendance() {
    const [attendance, setAttendance] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [subjectId, setSubjectId] = useState("");
    const [date, setDate] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch subjects for the filter
    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const response = await API.get("/admin/subjects");
                setSubjects(response.data.subjects || []);
            } catch (err) {
                console.error("Unable to load subjects:", err);
            }
        };

        fetchSubjects();
    }, []);

    // Fetch attendance whenever filters change
    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                setLoading(true);
                setError("");

                const params = {};

                if (subjectId) params.subjectId = subjectId;
                if (date) params.date = date;

                const response = await API.get("/admin/attendance", {
                    params
                });

                const records =
                    response.data.attendance ||
                    response.data.records ||
                    response.data.data ||
                    [];

                setAttendance(Array.isArray(records) ? records : []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load attendance records."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAttendance();
    }, [subjectId, date]);

    const formatDate = (value) => {
        if (!value) return "—";

        return new Date(value).toLocaleDateString("en-IN");
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Attendance Records
            </h1>

            <p className="mt-2 text-gray-600">
                View and filter attendance records across the university.
            </p>

            {/* Filters */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block mb-2 font-medium">
                        Filter by Subject
                    </label>

                    <select
                        value={subjectId}
                        onChange={(e) => setSubjectId(e.target.value)}
                        className="w-full border border-blue-200 rounded-lg p-3 outline-none focus:border-blue-600"
                    >
                        <option value="">All Subjects</option>

                        {subjects.map((subject) => (
                            <option key={subject._id} value={subject._id}>
                                {subject.subjectCode} - {subject.subjectName}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Filter by Date
                    </label>

                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full border border-blue-200 rounded-lg p-3 outline-none focus:border-blue-600"
                    />
                </div>
            </div>

            <button
                onClick={() => {
                    setSubjectId("");
                    setDate("");
                }}
                className="mt-4 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
            >
                Clear Filters
            </button>

            <p className="mt-6 text-gray-700">
                Total Records: <strong>{attendance.length}</strong>
            </p>

            {loading ? (
                <p className="mt-6">Loading attendance records...</p>
            ) : error ? (
                <p className="mt-6 text-blue-700">{error}</p>
            ) : attendance.length === 0 ? (
                <p className="mt-6 text-gray-600">
                    No attendance records found.
                </p>
            ) : (
                <div className="mt-4 overflow-x-auto border border-blue-100 rounded-lg">
                    <table className="w-full text-left">
                        <thead className="bg-blue-50 text-blue-700">
                            <tr>
                                <th className="p-4">Student ID</th>
                                <th className="p-4">Student Name</th>
                                <th className="p-4">Subject</th>
                                <th className="p-4">Teacher</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {attendance.map((record, index) => (
                                <tr
                                    key={record._id || index}
                                    className="border-t border-blue-100"
                                >
                                    <td className="p-4">
                                        {record.student?.studentId || "—"}
                                    </td>

                                    <td className="p-4">
                                        {record.student?.name || "—"}
                                    </td>

                                    <td className="p-4">
                                        {record.subject
                                            ? `${record.subject.subjectCode} - ${record.subject.subjectName}`
                                            : "—"}
                                    </td>

                                    <td className="p-4">
                                        {record.subject?.assignedTeacher?.name || "—"}
                                    </td>

                                    <td className="p-4">
                                        {formatDate(record.date)}
                                    </td>

                                    <td className="p-4">
                                        {record.status || "—"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default Attendance;