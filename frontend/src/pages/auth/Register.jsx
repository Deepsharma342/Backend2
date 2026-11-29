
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
        semester: 1,
        enrollmentYear: 2026
    });

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle form inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "studentId"
                    ? value.toUpperCase()
                    : value
        }));

        setMessage("");
    };

    // Student ID validation: BCA2026001
    const studentIdRegex = /^MMU\d{5}$/;
    const isStudentIdValid = studentIdRegex.test(formData.studentId);

    // Handle registration
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");

        if (!isStudentIdValid) {
            setMessage("Invalid Student ID. Format must be BCA2026001.");
            setMessageType("error");
            return;
        }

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
                error.response?.data?.message ||
                "Registration failed."
            );
            setMessageType("error");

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

                    {/* Student ID */}
                    <div>
                        <label className="block mb-2">
                            Student ID
                        </label>
{/* 
                        <input
                            type="text"
                            name="studentId"
                            value={formData.studentId}
                            onChange={handleChange}
                            placeholder="BCA2026001"
                            maxLength={10}
                            pattern="BCA[0-9]{7}"
                            title="Student ID must follow BCA2026001 format"
                            required
                            className={`w-full border rounded-md p-3 outline-none focus:border-blue-600 ${
                                formData.studentId && !isStudentIdValid
                                    ? "border-red-500"
                                    : "border-blue-100"
                            }`}
                        />
                    //   <input */}
                    <input

    type="text"
    name="studentId"
    value={formData.studentId}
    onChange={handleChange}
    placeholder="MMU10000"
    maxLength={8}
    pattern="MMU[0-9]{5}"
    title="Student ID must follow MMU10000 format"
    required
    className="w-full border border-blue-100 rounded-md p-3"
/>
                    <p className="text-sm text-gray-500 mt-1">
                    Format: MMU followed by exactly 5 digits.
                    </p>

                        {formData.studentId && !isStudentIdValid && (
                            <p className="text-sm text-red-600 mt-1">
                                Invalid ID. Example: BCA2026001
                            </p>
                        )}

                        {isStudentIdValid && (
                            <p className="text-sm text-green-600 mt-1">
                                Valid Student ID format.
                            </p>
                        )}
                    </div>

                    {/* Full Name */}
                    <div>
                        <label className="block mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block mb-2">
                            Email
                        </label>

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

                    {/* Password */}
                    <div>
                        <label className="block mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create password"
                            required
                            minLength={6}
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    {/* Department */}
                    <div>
                        <label className="block mb-2">
                            Department
                        </label>

                        <input
                            type="text"
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            placeholder="Computer Science"
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    {/* Semester */}
                    <div>
                        <label className="block mb-2">
                            Semester
                        </label>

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

                    {/* Enrollment Year */}
                    <div>
                        <label className="block mb-2">
                            Enrollment Year
                        </label>

                        <input
                            type="number"
                            name="enrollmentYear"
                            value={formData.enrollmentYear}
                            onChange={handleChange}
                            required
                            className="w-full border border-blue-100 rounded-md p-3"
                        />
                    </div>

                    {/* Message */}
                    {message && (
                        <p className={`p-3 rounded ${
                            messageType === "error"
                                ? "bg-red-50 text-red-700"
                                : "bg-green-50 text-green-700"
                        }`}>
                            {message}
                        </p>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading || !isStudentIdValid}
                        className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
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
