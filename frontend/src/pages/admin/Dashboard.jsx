
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Teacher form state
    const [teacher, setTeacher] = useState({
        id: "",
        name: "",
        department: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [creating, setCreating] = useState(false);

    // Fetch dashboard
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

    useEffect(() => {
        fetchDashboard();
    }, []);

    // Handle form inputs
    const handleChange = (e) => {
        setTeacher({
            ...teacher,
            [e.target.name]: e.target.value
        });
    };

    // Create teacher
    const handleCreateTeacher = async (e) => {
        e.preventDefault();

        setMessage("");
        setCreating(true);

        try {
            const response = await API.post(
                "/admin/teachers",
                teacher
            );

            setMessage(
                response.data.message || "Teacher created successfully!"
            );

            setMessageType("success");

            setTeacher({
                id: "",
                name: "",
                department: "",
                email: "",
                password: ""
            });

            // Refresh dashboard statistics
            await fetchDashboard();

        } catch (err) {
            setMessage(
                err.response?.data?.message ||
                "Unable to create teacher."
            );

            setMessageType("error");

        } finally {
            setCreating(false);
        }
    };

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

            {/* Create Teacher */}
            <div className="mt-8 border border-blue-100 rounded-lg p-6">

                <h2 className="text-xl font-semibold text-blue-700">
                    Create Teacher
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                    Register a new teacher account.
                </p>

                <form
                    onSubmit={handleCreateTeacher}
                    className="mt-5 space-y-4"
                >

                    <div>
                        <label className="block mb-2 font-medium">
                            Teacher ID
                        </label>

                        <input
                            type="text"
                            name="id"
                            value={teacher.id}
                            onChange={handleChange}
                            placeholder="Enter teacher ID"
                            required
                            className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-600"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Teacher Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={teacher.name}
                            onChange={handleChange}
                            placeholder="Enter teacher name"
                            required
                            className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-600"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Department
                        </label>

                        <input
                            type="text"
                            name="department"
                            value={teacher.department}
                            onChange={handleChange}
                            placeholder="Enter department"
                            required
                            className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-600"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={teacher.email}
                            onChange={handleChange}
                            placeholder="Enter teacher email"
                            required
                            className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-600"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={teacher.password}
                            onChange={handleChange}
                            placeholder="Create teacher password"
                            required
                            minLength={6}
                            className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-blue-600"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={creating}
                        className="bg-blue-700 text-white px-6 py-3 rounded-md hover:bg-blue-800 disabled:opacity-50"
                    >
                        {creating ? "Creating..." : "Create Teacher"}
                    </button>

                </form>

                {/* Success / Error Message */}
                {message && (
                    <p className={`mt-4 font-medium ${
                        messageType === "success"
                            ? "text-green-600"
                            : "text-red-600"
                    }`}>
                        {message}
                    </p>
                )}

            </div>

        </div>
    );
}

export default Dashboard;






