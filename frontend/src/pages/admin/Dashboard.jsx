
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await API.get("/admin/dashboard");
                setDashboard(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load admin dashboard."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return <p className="p-6">Loading dashboard...</p>;
    }

    if (error) {
        return <p className="p-6 text-blue-700">{error}</p>;
    }

    const admin = dashboard?.admin;
    const stats = dashboard?.statistics;

    const cards = [
        { title: "Total Teachers", value: stats?.totalTeachers ?? 0 },
        { title: "Total Students", value: stats?.totalStudents ?? 0 },
        { title: "Total Courses", value: stats?.totalCourses ?? 0 },
        { title: "Total Subjects", value: stats?.totalSubjects ?? 0 }
    ];

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Admin Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
                Welcome, {admin?.username || "Admin"}!
            </p>

            {/* Admin Information */}
            <div className="mt-6 border border-blue-100 rounded-lg p-5">
                <h2 className="text-xl font-semibold text-blue-700">
                    Admin Information
                </h2>

                <p className="mt-4">
                    <strong>Username:</strong> {admin?.username || "—"}
                </p>

                <p className="mt-3">
                    <strong>Email:</strong> {admin?.email || "—"}
                </p>
            </div>

            {/* Statistics */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {cards.map((card) => (
                    <div
                        key={card.title}
                        className="border border-blue-100 rounded-lg p-6"
                    >
                        <p className="text-gray-600">{card.title}</p>

                        <h2 className="mt-3 text-3xl font-bold text-blue-700">
                            {card.value}
                        </h2>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
