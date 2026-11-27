
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function Subjects() {
    const navigate = useNavigate();

    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch student's subjects
    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const response = await API.get("/students/dashboard");

                const data = response.data.dashboard || response.data;

                setSubjects(data.subjects || []);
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

    if (loading) {
        return <p className="p-6">Loading subjects...</p>;
    }

    if (error) {
        return (
            <div className="p-6 text-blue-700">
                {error}
            </div>
        );
    }

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold text-blue-700">
                My Subjects
            </h1>

            <p className="mt-2 text-gray-600">
                View your subjects, attendance and results.
            </p>

            {subjects.length === 0 ? (
                <p className="mt-6 text-gray-600">
                    No subjects available.
                </p>
            ) : (
                <div className="mt-6 border border-blue-100 rounded-lg overflow-hidden">

                    {subjects.map((subject) => (
                        <div
                            key={subject._id}
                            className="p-5 border-b border-blue-100 last:border-b-0"
                        >
                            <h2 className="text-lg font-semibold text-blue-700">
                                {subject.subjectCode} - {subject.subjectName}
                            </h2>

                            <p className="mt-2 text-gray-600">
                                Credits: {subject.credits ?? "—"}
                            </p>

                            <button
                                onClick={() =>
                                    navigate(`/student/subjects/${subject._id}`)
                                }
                                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                                View Details
                            </button>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Subjects;
