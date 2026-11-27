
import { useEffect, useState } from "react";
import API from "../../api/axios";

function TeacherResults() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const response = await API.get("/results/teacher");
                setResults(response.data.results || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load results."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, []);

    if (loading) {
        return <p className="p-6">Loading results...</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Student Results
            </h1>

            <p className="mt-2 text-gray-600">
                View results submitted for your assigned subjects.
            </p>

            {error && (
                <p className="mt-5 text-red-600">{error}</p>
            )}

            {!error && results.length === 0 && (
                <p className="mt-6 text-gray-600">
                    No results found.
                </p>
            )}

            {results.length > 0 && (
                <div className="mt-6 overflow-x-auto border border-blue-100 rounded-lg">
                    <table className="w-full text-left">
                        <thead className="bg-blue-50 text-blue-700">
                            <tr>
                                <th className="p-4">Student ID</th>
                                <th className="p-4">Student Name</th>
                                <th className="p-4">Subject</th>
                                <th className="p-4">Exam Type</th>
                                <th className="p-4">Marks</th>
                                <th className="p-4">Academic Year</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {results.map((result) => (
                                <tr
                                    key={result._id}
                                    className="border-t border-blue-100"
                                >
                                    <td className="p-4">
                                        {result.student?.studentId || "—"}
                                    </td>

                                    <td className="p-4">
                                        {result.student?.name || "—"}
                                    </td>

                                    <td className="p-4">
                                        {result.subject?.subjectCode || "—"}
                                        {" - "}
                                        {result.subject?.subjectName || ""}
                                    </td>

                                    <td className="p-4">
                                        {result.examType}
                                    </td>

                                    <td className="p-4 font-medium">
                                        {result.marksObtained} / {result.maxMarks}
                                    </td>

                                    <td className="p-4">
                                        {result.academicYear}
                                    </td>

                                    <td className="p-4">
                                        {result.isPublished
                                            ? "Published"
                                            : "Pending"}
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

export default TeacherResults;
