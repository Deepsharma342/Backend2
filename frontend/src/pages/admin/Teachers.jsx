
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Teachers() {
    const [teachers, setTeachers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTeachers = async () => {
            try {
                const response = await API.get("/admin/teachers");
                setTeachers(response.data.teachers || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load teachers."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTeachers();
    }, []);

    const filteredTeachers = teachers.filter((teacher) => {
        const value = search.toLowerCase();

        return (
            teacher.name?.toLowerCase().includes(value) ||
            teacher.teacherId?.toLowerCase().includes(value) ||
            teacher.email?.toLowerCase().includes(value)
        );
    });

    if (loading) {
        return <p className="p-6">Loading teachers...</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Manage Teachers
            </h1>

            <p className="mt-2 text-gray-600">
                View and search all registered teachers.
            </p>

            {error ? (
                <p className="mt-5 text-blue-700">{error}</p>
            ) : (
                <>
                    <input
                        type="text"
                        placeholder="Search by name, teacher ID or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full mt-6 border border-blue-200 rounded-md p-3 outline-none focus:border-blue-600"
                    />

                    <p className="mt-4 text-gray-600">
                        Total Teachers: {filteredTeachers.length}
                    </p>

                    {filteredTeachers.length === 0 ? (
                        <p className="mt-6 text-gray-600">
                            No teachers found.
                        </p>
                    ) : (
                        <div className="mt-5 overflow-x-auto border border-blue-100 rounded-lg">
                            <table className="w-full text-left">
                                <thead className="bg-blue-50 text-blue-700">
                                    <tr>
                                        <th className="p-4">Teacher ID</th>
                                        <th className="p-4">Name</th>
                                        <th className="p-4">Email</th>
                                        <th className="p-4">Department</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredTeachers.map((teacher) => (
                                        <tr
                                            key={teacher._id}
                                            className="border-t border-blue-100"
                                        >
                                            <td className="p-4">
                                                {teacher.teacherId || "—"}
                                            </td>
                                            <td className="p-4">
                                                {teacher.name || "—"}
                                            </td>
                                            <td className="p-4">
                                                {teacher.email || "—"}
                                            </td>
                                            <td className="p-4">
                                                {teacher.department || "—"}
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

export default Teachers;
