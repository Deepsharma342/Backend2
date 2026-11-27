import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import { Link } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [role, setRole] = useState("student");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            let endpoint = "";

            if (role === "admin") {
                endpoint = "/admin/login";
            } else if (role === "teacher") {
                endpoint = "/teachers/login";
            } else {
                endpoint = "/students/login";
            }

            const response = await API.post(endpoint, {
                email,
                password,
            });

            // Store logged-in role for frontend routing
            localStorage.setItem("role", role);

            // Redirect to respective dashboard
            navigate(`/${role}/dashboard`);

        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4">
            <div className="w-full max-w-md border border-blue-100 rounded-lg p-8">

                <h1 className="text-2xl font-semibold text-blue-700 text-center">
                    StTeacher
                </h1>

                <p className="text-center text-gray-600 mt-2 mb-6">
                    University Management System
                </p>

                <form onSubmit={handleLogin} className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Login As
                        </label>

                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-600"
                        >
                            <option value="admin">Admin</option>
                            <option value="teacher">Teacher</option>
                            <option value="student">Student</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-600"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-600"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-blue-700 bg-blue-50 p-2 rounded">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
<p className="text-center mt-5 text-gray-600">
    New student?{" "}
    <Link to="/register" className="text-blue-600">
        Register here
    </Link>
</p>
                </form>
            </div>
        </div>
    );
}

export default Login;
