
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Students() {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await API.get("/admin/students");
                setStudents(response.data.students || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load students."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    const filteredStudents = students.filter((student) => {
        const value = search.toLowerCase();

        return (
            student.name?.toLowerCase().includes(value) ||
            student.studentId?.toLowerCase().includes(value) ||
            student.email?.toLowerCase().includes(value)
        );
    });

    if (loading) {
        return <p className="p-6">Loading students...</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Manage Students
            </h1>

            <p className="mt-2 text-gray-600">
                View and search all registered students.
            </p>

            {error && (
                <p className="mt-5 text-blue-700">{error}</p>
            )}

            {!error && (
                <>
                    <div className="mt-6">
                        <input
                            type="text"
                            placeholder="Search by name, student ID or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full border border-blue-200 rounded-md p-3 outline-none focus:border-blue-600"
                        />
                    </div>

                    <p className="mt-4 text-gray-600">
                        Total Students: {filteredStudents.length}
                    </p>

                    {filteredStudents.length === 0 ? (
                        <p className="mt-6 text-gray-600">
                            No students found.
                        </p>
                    ) : (
                        <div className="mt-5 overflow-x-auto border border-blue-100 rounded-lg">
                            <table className="w-full text-left">
                                <thead className="bg-blue-50 text-blue-700">
                                    <tr>
                                        <th className="p-4">Student ID</th>
                                        <th className="p-4">Name</th>
                                        <th className="p-4">Email</th>
                                        <th className="p-4">Course</th>
                                        <th className="p-4">Semester</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredStudents.map((student) => (
                                        <tr
                                            key={student._id}
                                            className="border-t border-blue-100"
                                        >
                                            <td className="p-4">
                                                {student.studentId || "—"}
                                            </td>

                                            <td className="p-4">
                                                {student.name || "—"}
                                            </td>

                                            <td className="p-4">
                                                {student.email || "—"}
                                            </td>

                                            <td className="p-4">
                                                {student.course?.courseCode || "—"}
                                            </td>

                                            <td className="p-4">
                                                {student.semester ?? "—"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default Students;
