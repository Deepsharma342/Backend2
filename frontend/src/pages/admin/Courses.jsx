
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Courses() {
    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        courseCode: "",
        courseName: "",
        department: "",
        duration: "",
        totalSemesters: ""
    });

    const fetchCourses = async () => {
        try {
            const response = await API.get("/admin/courses");
            setCourses(response.data.courses || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load courses."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setFormData({
            courseCode: "",
            courseName: "",
            department: "",
            duration: "",
            totalSemesters: ""
        });
        setEditingId(null);
    };

    // ADD OR UPDATE COURSE
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const payload = {
            ...formData,
            duration: Number(formData.duration),
            totalSemesters: Number(formData.totalSemesters)
        };

        try {
            let response;

            if (editingId) {
                response = await API.put(
                    `/admin/courses/${editingId}`,
                    payload
                );
            } else {
                response = await API.post("/admin/courses", payload);
            }

            setMessage(response.data.message);
            resetForm();
            await fetchCourses();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Course operation failed."
            );
        }
    };

    // LOAD COURSE INTO FORM
    const handleEdit = (course) => {
        setEditingId(course._id);

        setFormData({
            courseCode: course.courseCode || "",
            courseName: course.courseName || "",
            department: course.department || "",
            duration: course.duration ?? "",
            totalSemesters: course.totalSemesters ?? ""
        });

        setMessage("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE COURSE
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this course?"
        );

        if (!confirmed) return;

        setError("");
        setMessage("");

        try {
            const response = await API.delete(`/admin/courses/${id}`);

            setMessage(response.data.message);

            if (editingId === id) {
                resetForm();
            }

            await fetchCourses();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete course."
            );
        }
    };

    const filteredCourses = courses.filter((course) => {
        const value = search.toLowerCase();

        return (
            course.courseCode?.toLowerCase().includes(value) ||
            course.courseName?.toLowerCase().includes(value)
        );
    });

    if (loading) {
        return <p className="p-6">Loading courses...</p>;
    }

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold text-blue-700">
                Manage Courses
            </h1>

            <p className="mt-2 text-gray-600">
                Add, edit, delete and view university courses.
            </p>

            {/* ADD / EDIT FORM */}
            <form
                onSubmit={handleSubmit}
                className="mt-6 border border-blue-100 rounded-lg p-5"
            >
                <h2 className="text-xl font-semibold text-blue-700 mb-4">
                    {editingId ? "Edit Course" : "Add New Course"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <input
                        name="courseCode"
                        value={formData.courseCode}
                        onChange={handleChange}
                        placeholder="Course Code"
                        required
                        className="border border-blue-200 rounded-md p-3"
                    />

                    <input
                        name="courseName"
                        value={formData.courseName}
                        onChange={handleChange}
                        placeholder="Course Name"
                        required
                        className="border border-blue-200 rounded-md p-3"
                    />

                    <input
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        placeholder="Department"
                        required
                        className="border border-blue-200 rounded-md p-3"
                    />

                    <input
                        type="number"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="Duration (years)"
                        min="1"
                        required
                        className="border border-blue-200 rounded-md p-3"
                    />

                    <input
                        type="number"
                        name="totalSemesters"
                        value={formData.totalSemesters}
                        onChange={handleChange}
                        placeholder="Total Semesters"
                        min="1"
                        required
                        className="border border-blue-200 rounded-md p-3"
                    />

                </div>

                <div className="flex gap-3 mt-5">

                    <button
                        type="submit"
                        className="px-5 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                        {editingId ? "Update Course" : "Add Course"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="px-5 py-3 border border-blue-600 text-blue-700 rounded-md"
                        >
                            Cancel Edit
                        </button>
                    )}

                </div>
            </form>

            {message && (
                <p className="mt-4 text-blue-700">{message}</p>
            )}

            {error && (
                <p className="mt-4 text-red-600">{error}</p>
            )}

            {/* SEARCH */}
            <input
                type="text"
                placeholder="Search by course code or course name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full mt-6 border border-blue-200 rounded-md p-3"
            />

            <p className="mt-4 text-gray-600">
                Total Courses: {filteredCourses.length}
            </p>

            {/* COURSE TABLE */}
            <div className="mt-5 overflow-x-auto border border-blue-100 rounded-lg">

                <table className="w-full text-left">
                    <thead className="bg-blue-50 text-blue-700">
                        <tr>
                            <th className="p-4">Course Code</th>
                            <th className="p-4">Course Name</th>
                            <th className="p-4">Department</th>
                            <th className="p-4">Duration</th>
                            <th className="p-4">Semesters</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredCourses.map((course) => (
                            <tr
                                key={course._id}
                                className="border-t border-blue-100"
                            >
                                <td className="p-4">{course.courseCode}</td>
                                <td className="p-4">{course.courseName}</td>
                                <td className="p-4">{course.department || "—"}</td>
                                <td className="p-4">{course.duration ?? "—"} years</td>
                                <td className="p-4">{course.totalSemesters ?? "—"}</td>

                                <td className="p-4">
                                    <div className="flex gap-2">

                                        <button
                                            onClick={() => handleEdit(course)}
                                            className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(course._id)}
                                            className="px-3 py-2 border border-blue-600 text-blue-700 rounded hover:bg-blue-50"
                                        >
                                            Delete
                                        </button>

                                    </div>
                                </td>
                            </tr>
                        ))}

                        {filteredCourses.length === 0 && (
                            <tr>
                                <td colSpan="6" className="p-5 text-center text-gray-600">
                                    No courses found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

            </div>

        </div>
    );
}

export default Courses;
