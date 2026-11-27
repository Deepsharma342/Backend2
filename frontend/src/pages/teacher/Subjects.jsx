
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Subjects() {
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const response = await API.get("/teachers/subjects");

                console.log("Teacher Subjects:", response.data);

                setSubjects(response.data.subjects || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load assigned subjects."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSubjects();
    }, []);

    if (loading) {
        return <p className="p-6">Loading subjects...</p>;
    }

    if (error) {
        return <p className="p-6 text-red-600">{error}</p>;
    }

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold text-blue-700">
                My Subjects
            </h1>

            <p className="mt-2 text-gray-600">
                View all subjects assigned to you.
            </p>

            <p className="mt-6 text-gray-600">
                Total Assigned Subjects: {subjects.length}
            </p>

            {subjects.length === 0 ? (
                <p className="mt-6 text-gray-600">
                    No subjects have been assigned to you yet.
                </p>
            ) : (
                <div className="mt-5 overflow-x-auto border border-blue-100 rounded-lg">

                    <table className="w-full text-left">
                        <thead className="bg-blue-50 text-blue-700">
                            <tr>
                                <th className="p-4">Subject Code</th>
                                <th className="p-4">Subject Name</th>
                                <th className="p-4">Course</th>
                                <th className="p-4">Semester</th>
                                <th className="p-4">Credits</th>
                            </tr>
                        </thead>

                        <tbody>
                            {subjects.map((subject) => (
                                <tr
                                    key={subject._id}
                                    className="border-t border-blue-100"
                                >
                                    <td className="p-4">
                                        {subject.subjectCode || "—"}
                                    </td>

                                    <td className="p-4">
                                        {subject.subjectName || "—"}
                                    </td>

                                    <td className="p-4">
                                        {subject.course?.courseCode ||
                                            subject.course ||
                                            "—"}
                                    </td>

                                    <td className="p-4">
                                        {subject.semester ?? "—"}
                                    </td>

                                    <td className="p-4">
                                        {subject.credits ?? "—"}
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

export default Subjects;
