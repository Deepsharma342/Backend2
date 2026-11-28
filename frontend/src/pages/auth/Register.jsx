
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        studentId: "",
        name: "",
        email: "",
        password: "",
        department: "",
        course: "",
        semester: 1,
        enrollmentYear: 2026
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            await API.post("/students/register", {
                ...formData,
                semester: Number(formData.semester),
                enrollmentYear: Number(formData.enrollmentYear)
            });

            alert("Student registration successful!");
            navigate("/login");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Registration failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4 py-8">
            <div className="w-full max-w-lg border border-blue-100 rounded-lg p-8">

                <h1 className="text-3xl font-bold text-blue-700 text-center">
                    StTeacher
                </h1>

                <p className="text-center text-gray-600 mt-2 mb-8">
                    Student Registration
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block mb-2">Student ID</label>
                        <input
                            name="studentId"
                            value={formData.studentId}
                            onChange={handleChange}
                            placeholder="BCA2026010"
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Full Name</label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create password"
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Department</label>
                        <input
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            placeholder="Computer Science"
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Course</label>
                        <input
                            name="course"
                            value={formData.course}
                            onChange={handleChange}
                            placeholder="Enter course ID"
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                        <p className="text-sm text-gray-500 mt-1">
                            Enter your course MongoDB ID for now.
                        </p>
                    </div>

                    <div>
                        <label className="block mb-2">Semester</label>
                        <select
                            name="semester"
                            value={formData.semester}
                            onChange={handleChange}
                            className="w-full border border-blue-100 rounded-md p-3"
                        >
                            {[1, 2, 3, 4, 5, 6].map((sem) => (
                                <option key={sem} value={sem}>
                                    Semester {sem}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2">Enrollment Year</label>
                        <input
                            type="number"
                            name="enrollmentYear"
                            value={formData.enrollmentYear}
                            onChange={handleChange}
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    {message && (
                        <p className="bg-blue-50 text-blue-700 p-3 rounded">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 disabled:opacity-60"
                    >
                        {loading ? "Registering..." : "Register as Student"}
                    </button>

                </form>

                <p className="text-center mt-5 text-gray-600">
                    Already registered?{" "}
                    <Link to="/login" className="text-blue-600">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
