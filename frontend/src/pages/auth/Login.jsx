
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function Login() {
    const navigate = useNavigate();

    const [role, setRole] = useState("student");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle role-based registration
    const handleRegisterClick = () => {
        setError("");

        if (role === "admin") {
            setError(
                "Admin registration is restricted. Only authorized administrators can create admin accounts."
            );
        } else if (role === "teacher") {
            setError(
                "Teacher registration is restricted. Please contact your university administrator."
            );
        } else {
            navigate("/register");
        }
    };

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

            await API.post(endpoint, { email, password });

            localStorage.setItem("role", role);
            navigate(`/${role}/dashboard`);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputStyle =
        "w-full border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4">
            <div className="w-full max-w-md border border-blue-100 rounded-lg p-8">

                <h1 className="text-2xl font-semibold text-blue-700 text-center">
                    StTeacher
                </h1>

                <p className="text-center text-gray-600 mt-2 mb-6">
                    University Management System
                </p>

                <form onSubmit={handleLogin} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Login As
                        </label>

                        <select
                            value={role}
                            onChange={(e) => {
                                setRole(e.target.value);
                                setError("");
                            }}
                            className={inputStyle}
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
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                                className={`${inputStyle} pr-16`}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600"
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <p className="text-sm text-red-600 bg-red-50 border border-red-100 p-3 rounded-md">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 disabled:opacity-60"
                    >
                        {loading ? "Logging in..." : "Login as " + role}
                    </button>

                    <p className="text-center pt-5 text-gray-600">
                        {role === "student"
                            ? "New student? "
                            : "Don't have an account? "}

                        <button
                            type="button"
                            onClick={handleRegisterClick}
                            className="text-blue-600 hover:underline"
                        >
                            Register here
                        </button>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Login;
