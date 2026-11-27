
import { useEffect, useState } from "react";
import API from "../../api/axios";

function AssignSubjects() {
    const [teachers, setTeachers] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [teacherId, setTeacherId] = useState("");
    const [subjectId, setSubjectId] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const fetchData = async () => {
        try {
            const [teacherResponse, subjectResponse] =
                await Promise.all([
                    API.get("/admin/teachers"),
                    API.get("/admin/subjects")
                ]);

            setTeachers(teacherResponse.data.teachers || []);
            setSubjects(subjectResponse.data.subjects || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load teachers and subjects."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAssign = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (!teacherId || !subjectId) {
            setError("Please select both teacher and subject.");
            return;
        }

        try {
            setSubmitting(true);

            const response = await API.post(
                "/admin/assign-subject",
                { teacherId, subjectId }
            );

            setMessage(response.data.message);
            setSubjectId("");

            await fetchData();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to assign subject."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleRemove = async (teacherId, subjectId) => {
        const confirmed = window.confirm(
            "Are you sure you want to remove this assignment?"
        );

        if (!confirmed) return;

        setMessage("");
        setError("");

        try {
            const response = await API.post(
                "/admin/remove-subject",
                { teacherId, subjectId }
            );

            setMessage(response.data.message);

            await fetchData();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to remove assignment."
            );
        }
    };

    if (loading) {
        return <p className="p-6">Loading...</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Assign Subjects
            </h1>

            <p className="mt-2 text-gray-600">
                Assign and manage teacher subjects.
            </p>

            <form
                onSubmit={handleAssign}
                className="mt-6 max-w-2xl border border-blue-100 rounded-lg p-6"
            >
                <label className="block font-medium mb-2">
                    Select Teacher
                </label>

                <select
                    value={teacherId}
                    onChange={(e) => setTeacherId(e.target.value)}
                    className="w-full border border-blue-200 rounded-md p-3 mb-5"
                >
                    <option value="">Choose Teacher</option>

                    {teachers.map((teacher) => (
                        <option key={teacher._id} value={teacher._id}>
                            {teacher.name} - {teacher.email}
                        </option>
                    ))}
                </select>

                <label className="block font-medium mb-2">
                    Select Subject
                </label>

                <select
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    className="w-full border border-blue-200 rounded-md p-3 mb-5"
                >
                    <option value="">Choose Subject</option>

                    {subjects.map((subject) => (
                        <option
                            key={subject._id}
                            value={subject._id}
                            disabled={Boolean(subject.assignedTeacher)}
                        >
                            {subject.subjectCode} - {subject.subjectName}
                            {subject.assignedTeacher ? " (Assigned)" : ""}
                        </option>
                    ))}
                </select>

                {error && (
                    <p className="text-blue-700 mb-4">{error}</p>
                )}

                {message && (
                    <p className="text-blue-700 mb-4">{message}</p>
                )}

                <button
                    type="submit"
                    disabled={submitting}
                    className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                    {submitting ? "Assigning..." : "Assign Subject"}
                </button>
            </form>

            <div className="mt-10">
                <h2 className="text-2xl font-semibold text-blue-700 mb-5">
                    Current Assignments
                </h2>

                <div className="overflow-x-auto border border-blue-100 rounded-lg">
                    <table className="w-full text-left">
                        <thead className="bg-blue-50 text-blue-700">
                            <tr>
                                <th className="p-4">Subject</th>
                                <th className="p-4">Teacher</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {subjects
                                .filter(subject => subject.assignedTeacher)
                                .map(subject => {
                                    const assignedTeacher =
                                        typeof subject.assignedTeacher === "object"
                                            ? subject.assignedTeacher
                                            : teachers.find(
                                                teacher =>
                                                    teacher._id ===
                                                    subject.assignedTeacher
                                            );

                                    return (
                                        <tr
                                            key={subject._id}
                                            className="border-t border-blue-100"
                                        >
                                            <td className="p-4">
                                                {subject.subjectCode} - {subject.subjectName}
                                            </td>

                                            <td className="p-4">
                                                {assignedTeacher?.name || "Assigned"}
                                            </td>

                                            <td className="p-4">
                                                <button
                                                    onClick={() =>
                                                        handleRemove(
                                                            assignedTeacher?._id ||
                                                            subject.assignedTeacher,
                                                            subject._id
                                                        )
                                                    }
                                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}

                            {subjects.every(
                                subject => !subject.assignedTeacher
                            ) && (
                                <tr>
                                    <td
                                        colSpan="3"
                                        className="p-5 text-center text-gray-600"
                                    >
                                        No subject assignments yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default AssignSubjects;
