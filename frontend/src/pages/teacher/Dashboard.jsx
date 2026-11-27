
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Dashboard() {
    const [teacher, setTeacher] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await API.get("/teachers/dashboard");
                setTeacher(response.data.teacher);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load teacher dashboard."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) return <p className="p-6">Loading dashboard...</p>;

    if (error) {
        return <p className="p-6 text-blue-700">{error}</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Teacher Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
                Welcome, {teacher?.name}!
            </p>

            <div className="mt-6 border border-blue-100 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-blue-700 mb-4">
                    Teacher Information
                </h2>

                <p className="mb-3">
                    <strong>Name:</strong> {teacher?.name || "—"}
                </p>

                <p className="mb-3">
                    <strong>Teacher ID:</strong> {teacher?.id || "—"}
                </p>

                <p className="mb-3">
                    <strong>Email:</strong> {teacher?.email || "—"}
                </p>

                <p>
                    <strong>Department:</strong> {teacher?.department || "—"}
                </p>
            </div>
        </div>
    );
}

export default Dashboard;
