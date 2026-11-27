
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Subjects() {
    const [subjects, setSubjects] = useState([]);
    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        subjectCode: "",
        subjectName: "",
        course: "",
        semester: "",
        credits: ""
    });

    const fetchData = async () => {
        try {
            const [subjectResponse, courseResponse] = await Promise.all([
                API.get("/admin/subjects"),
                API.get("/admin/courses")
            ]);

            setSubjects(subjectResponse.data.subjects || []);
            setCourses(courseResponse.data.courses || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load subjects."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setFormData({
            subjectCode: "",
            subjectName: "",
            course: "",
            semester: "",
            credits: ""
        });
        setEditingId(null);
    };

    // ADD OR UPDATE SUBJECT
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const payload = {
            ...formData,
            semester: Number(formData.semester),
            credits: Number(formData.credits)
        };

        try {
            let response;

            if (editingId) {
                response = await API.put(
                    `/admin/subjects/${editingId}`,
                    payload
                );
            } else {
                response = await API.post("/admin/subjects", payload);
            }

            setMessage(response.data.message);
            resetForm();
            await fetchData();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Subject operation failed."
            );
        }
    };

    // EDIT SUBJECT
    const handleEdit = (subject) => {
        setEditingId(subject._id);

        setFormData({
            subjectCode: subject.subjectCode || "",
            subjectName: subject.subjectName || "",
            course: subject.course?._id || subject.course || "",
            semester: subject.semester ?? "",
            credits: subject.credits ?? ""
        });

        setError("");
        setMessage("");

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // DELETE SUBJECT
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this subject?")) {
            return;
        }

        setError("");
        setMessage("");

        try {
            const response = await API.delete(`/admin/subjects/${id}`);

            setMessage(response.data.message);

            if (editingId === id) {
                resetForm();
            }

            await fetchData();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete subject."
            );
        }
    };

    const filteredSubjects = subjects.filter((subject) => {
        const value = search.toLowerCase();

        return (
            subject.subjectCode?.toLowerCase().includes(value) ||
            subject.subjectName?.toLowerCase().includes(value) ||
            subject.course?.courseCode?.toLowerCase().includes(value)
        );
    });

    if (loading) {
        return <p className="p-6">Loading subjects...</p>;
    }

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold text-blue-700">
                Manage Subjects
            </h1>

            <p className="mt-2 text-gray-600">
                Add, edit, delete and view university subjects.
            </p>

            {/* ADD / EDIT FORM */}
            <form
                onSubmit={handleSubmit}
                className="mt-6 border border-blue-100 rounded-lg p-5"
            >
                <h2 className="text-xl font-semibold text-blue-700 mb-4">
                    {editingId ? "Edit Subject" : "Add New Subject"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <input
                        name="subjectCode"
                        value={formData.subjectCode}
                        onChange={handleChange}
                        placeholder="Subject Code"
                        required
                        className="border border-blue-200 rounded-md p-3"
                    />

                    <input
                        name="subjectName"
                        value={formData.subjectName}
                        onChange={handleChange}
                        placeholder="Subject Name"
                        required
                        className="border border-blue-200 rounded-md p-3"
                    />

                    <select
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        required
                        className="border border-blue-200 rounded-md p-3"
                    >
                        <option value="">Select Course</option>

                        {courses.map((course) => (
                            <option key={course._id} value={course._id}>
                                {course.courseCode} - {course.courseName}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        name="semester"
                        value={formData.semester}
                        onChange={handleChange}
                        placeholder="Semester"
                        min="1"
                        required
                        className="border border-blue-200 rounded-md p-3"
                    />

                    <input
                        type="number"
                        name="credits"
                        value={formData.credits}
                        onChange={handleChange}
                        placeholder="Credits"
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
                        {editingId ? "Update Subject" : "Add Subject"}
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
                placeholder="Search by subject code, name or course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full mt-6 border border-blue-200 rounded-md p-3"
            />

            <p className="mt-4 text-gray-600">
                Total Subjects: {filteredSubjects.length}
            </p>

            {/* SUBJECT TABLE */}
            <div className="mt-5 overflow-x-auto border border-blue-100 rounded-lg">
                <table className="w-full text-left">
                    <thead className="bg-blue-50 text-blue-700">
                        <tr>
                            <th className="p-4">Subject Code</th>
                            <th className="p-4">Subject Name</th>
                            <th className="p-4">Course</th>
                            <th className="p-4">Semester</th>
                            <th className="p-4">Credits</th>
                            <th className="p-4">Assigned Teacher</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredSubjects.map((subject) => (
                            <tr
                                key={subject._id}
                                className="border-t border-blue-100"
                            >
                                <td className="p-4">{subject.subjectCode}</td>
                                <td className="p-4">{subject.subjectName}</td>
                                <td className="p-4">
                                    {subject.course?.courseCode || "—"}
                                </td>
                                <td className="p-4">{subject.semester}</td>
                                <td className="p-4">{subject.credits}</td>
                                <td className="p-4">
                                    {subject.assignedTeacher?.name || "Not assigned"}
                                </td>
                                <td className="p-4">
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleEdit(subject)}
                                            className="px-3 py-2 bg-blue-600 text-white rounded"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(subject._id)}
                                            className="px-3 py-2 border border-blue-600 text-blue-700 rounded"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {filteredSubjects.length === 0 && (
                            <tr>
                                <td colSpan="7" className="p-5 text-center text-gray-600">
                                    No subjects found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default Subjects;
