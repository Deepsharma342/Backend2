
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Results() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const response = await API.get("/results/my-results");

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
                My Results
            </h1>

            <p className="mt-2 text-gray-600">
                View your published academic results.
            </p>

            {error && (
                <p className="mt-5 p-3 bg-blue-50 text-blue-700">
                    {error}
                </p>
            )}

            {!error && results.length === 0 && (
                <p className="mt-6 text-gray-600">
                    No published results available.
                </p>
            )}

            {results.length > 0 && (
                <div className="mt-6 overflow-x-auto border border-blue-100 rounded-lg">
                    <table className="w-full text-left">
                <thead className="bg-blue-50 text-blue-700">
                    <tr>
                        <th className="p-4">Subject</th>
                        <th className="p-4">Exam Type</th>
                        <th className="p-4">Marks</th>
                        <th className="p-4">Maximum</th>
                        <th className="p-4">Semester</th>
                        <th className="p-4">Academic Year</th>
                    </tr>
                </thead>

                <tbody>
                    {results.map((result) => (
                        <tr
                            key={result._id}
                            className="border-t border-blue-100"
                        >
                            <td className="p-4">
                                {result.subject?.subjectCode} -{" "}
                                {result.subject?.subjectName}
                            </td>

                            <td className="p-4">
                                {result.examType}
                            </td>

                            <td className="p-4 font-semibold text-blue-700">
                                {result.marksObtained}
                            </td>

                            <td className="p-4">
                                {result.maxMarks}
                            </td>

                            <td className="p-4">
                                {result.semester}
                            </td>

                            <td className="p-4">
                                {result.academicYear}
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

export default Results;
