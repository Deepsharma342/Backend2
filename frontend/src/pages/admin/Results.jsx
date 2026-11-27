
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Results() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [updatingId, setUpdatingId] = useState("");

    const fetchResults = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/admin/results");
            setResults(response.data.results || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to fetch results."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResults();
    }, []);

    const togglePublish = async (result) => {
        try {
            setUpdatingId(result._id);
            setError("");

            await API.patch(
                `/admin/results/${result._id}/publish`,
                {
                    isPublished: !result.isPublished
                }
            );

            setResults((previousResults) =>
                previousResults.map((item) =>
                    item._id === result._id
                        ? { ...item, isPublished: !item.isPublished }
                        : item
                )
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update result status."
            );
        } finally {
            setUpdatingId("");
        }
    };

    const filteredResults = results.filter((result) => {
        const searchText = search.toLowerCase();

        return (
            result.student?.name?.toLowerCase().includes(searchText) ||
            result.student?.studentId?.toLowerCase().includes(searchText) ||
            result.subject?.subjectCode?.toLowerCase().includes(searchText) ||
            result.subject?.subjectName?.toLowerCase().includes(searchText)
        );
    });

    const publishedCount = results.filter(
        (result) => result.isPublished
    ).length;

    const pendingCount = results.length - publishedCount;

    if (loading) {
        return <p className="p-6">Loading results...</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Manage Results
            </h1>

            <p className="mt-2 text-gray-600">
                View, publish and manage student examination results.
            </p>

            {error && (
                <p className="mt-4 text-blue-700">{error}</p>
            )}

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="border border-blue-100 rounded-lg p-5">
                    <p className="text-gray-600">Total Results</p>
                    <h2 className="text-2xl font-bold text-blue-700 mt-2">
                        {results.length}
                    </h2>
                </div>

                <div className="border border-blue-100 rounded-lg p-5">
                    <p className="text-gray-600">Published</p>
                    <h2 className="text-2xl font-bold text-blue-700 mt-2">
                        {publishedCount}
                    </h2>
                </div>

                <div className="border border-blue-100 rounded-lg p-5">
                    <p className="text-gray-600">Pending</p>
                    <h2 className="text-2xl font-bold text-blue-700 mt-2">
                        {pendingCount}
                    </h2>
                </div>
            </div>

            {/* Search */}
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by student name, ID or subject..."
                className="w-full mt-6 p-3 border border-blue-200 rounded-lg outline-none focus:border-blue-600"
            />

            <p className="mt-5 text-gray-700">
                Showing Results: <strong>{filteredResults.length}</strong>
            </p>

            {/* Results Table */}
            {filteredResults.length === 0 ? (
                <p className="mt-6 text-gray-600">
                    No results found.
                </p>
            ) : (
                <div className="mt-4 overflow-x-auto border border-blue-100 rounded-lg">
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
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredResults.map((result) => (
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
                                        {result.subject?.subjectCode || "—"} -{" "}
                                        {result.subject?.subjectName || ""}
                                    </td>

                                    <td className="p-4">
                                        {result.examType}
                                    </td>

                                    <td className="p-4">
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

                                    <td className="p-4">
                                        <button
                                            onClick={() => togglePublish(result)}
                                            disabled={updatingId === result._id}
                                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                                        >
                                            {updatingId === result._id
                                                ? "Updating..."
                                                : result.isPublished
                                                ? "Unpublish"
                                                : "Publish"}
                                        </button>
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
