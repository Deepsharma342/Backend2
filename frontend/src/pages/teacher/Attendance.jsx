
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Attendance() {
    const [subjects, setSubjects] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState("");
    const [students, setStudents] = useState([]);
    const [attendance, setAttendance] = useState({});
    const [date, setDate] = useState(
        new Date().toLocaleDateString("en-CA")
    );

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Fetch teacher's assigned subjects
    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const response = await API.get("/teachers/subjects");

                const data = response.data.subjects || [];
                setSubjects(data);

                if (data.length > 0) {
                    setSelectedSubject(data[0]._id);
                }
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load subjects."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSubjects();
    }, []);

    // Fetch students whenever subject changes
    useEffect(() => {
        if (!selectedSubject) return;

        const fetchStudents = async () => {
            try {
                setError("");
                setMessage("");
                setStudents([]);
                setAttendance({});

                const response = await API.get(
                    `/attendance/students?subjectId=${selectedSubject}`
                );

                const data = response.data.students || [];

                setStudents(data);

                const initialAttendance = {};

                data.forEach((student) => {
                    initialAttendance[student._id] = "Present";
                });

                setAttendance(initialAttendance);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load students."
                );
            }
        };

        fetchStudents();
    }, [selectedSubject]);

    // Change individual student's attendance
    const handleStatusChange = (studentId, status) => {
        setAttendance((prev) => ({
            ...prev,
            [studentId]: status
        }));
    };

    // Submit attendance
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const attendanceData = students.map((student) => ({
                studentId: student._id,
                status: attendance[student._id]
            }));

            const response = await API.post("/attendance/mark", {
                subjectId: selectedSubject,
                date,
                attendance: attendanceData
            });

            setMessage(
                response.data.message ||
                "Attendance marked successfully."
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save attendance."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="p-6">Loading subjects...</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Mark Attendance
            </h1>

            <p className="mt-2 text-gray-600">
                Select a subject and mark student attendance.
            </p>

            {error && (
                <p className="mt-5 text-blue-700">{error}</p>
            )}

            {message && (
                <p className="mt-5 p-3 bg-blue-50 text-blue-700 rounded">
                    {message}
                </p>
            )}

            {subjects.length === 0 ? (
                <p className="mt-6 text-gray-600">
                    No subjects assigned to you.
                </p>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                        <div>
                            <label className="block mb-2 font-medium">
                                Select Subject
                            </label>

                            <select
                                value={selectedSubject}
                                onChange={(e) =>
                                    setSelectedSubject(e.target.value)
                                }
                                className="w-full border border-blue-200 rounded-md p-3"
                            >
                                {subjects.map((subject) => (
                                    <option
                                        key={subject._id}
                                        value={subject._id}
                                    >
                                        {subject.subjectCode} - {subject.subjectName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block mb-2 font-medium">
                                Attendance Date
                            </label>

                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full border border-blue-200 rounded-md p-3"
                            />
                        </div>
                    </div>

                    {students.length === 0 ? (
                        <p className="mt-6 text-gray-600">
                            No students found for this subject.
                        </p>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="mt-6 overflow-x-auto border border-blue-100 rounded-lg">
                                <table className="w-full text-left">
                                    <thead className="bg-blue-50 text-blue-700">
                                        <tr>
                                            <th className="p-4">Student ID</th>
                                            <th className="p-4">Name</th>
                                            <th className="p-4">Email</th>
                                            <th className="p-4">Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {students.map((student) => (
                                            <tr
                                                key={student._id}
                                                className="border-t border-blue-100"
                                            >
                                                <td className="p-4">
                                                    {student.studentId}
                                                </td>

                                                <td className="p-4">
                                                    {student.name}
                                                </td>

                                                <td className="p-4">
                                                    {student.email}
                                                </td>

                                                <td className="p-4">
                                                    <select
                                                        value={
                                                            attendance[student._id] || "Present"
                                                        }
                                                        onChange={(e) =>
                                                            handleStatusChange(
                                                                student._id,
                                                                e.target.value
                                                            )
                                                        }
                                                        className="border border-blue-200 rounded-md p-2"
                                                    >
                                                        <option value="Present">
                                                            Present
                                                        </option>

                                                        <option value="Absent">
                                                            Absent
                                                        </option>
                                                    </select>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <button
                                type="submit"
                                disabled={saving}
                                className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Submit Attendance"}
                            </button>
                        </form>
                    )}
                </>
            )}
        </div>
    );
}

export default Attendance;
