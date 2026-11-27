
import { useEffect, useState } from "react";
import API from "../../api/axios";

function AddResults() {
    const [subjects, setSubjects] = useState([]);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        subjectId: "",
        studentId: "",
        examType: "Internal",
        marksObtained: "",
        maxMarks: 100,
        academicYear: "2026-2027"
    });

    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const res = await API.get("/teachers/subjects");
                const data = res.data.subjects || [];

                setSubjects(data);

                if (data.length > 0) {
                    setForm(prev => ({
                        ...prev,
                        subjectId: data[0]._id
                    }));
                }
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load subjects"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSubjects();
    }, []);

    useEffect(() => {
        if (!form.subjectId) return;

        const fetchStudents = async () => {
            setStudents([]);
            setError("");

            try {
                const res = await API.get(
                    "/attendance/students",
                    {
                        params: {
                            subjectId: form.subjectId
                        }
                    }
                );

                const data = res.data.students || [];

                setStudents(data);
                setForm(prev => ({
                    ...prev,
                    studentId: ""
                }));
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load students"
                );
            }
        };

        fetchStudents();
    }, [form.subjectId]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        const marks = Number(form.marksObtained);
        const maximum = Number(form.maxMarks);

        if (
            !form.subjectId ||
            !form.studentId ||
            form.marksObtained === "" ||
            form.maxMarks === "" ||
            !Number.isFinite(marks) ||
            !Number.isFinite(maximum) ||
            maximum <= 0 ||
            marks < 0 ||
            marks > maximum
        ) {
            setError("Please enter valid result details.");
            return;
        }

        const selectedSubject = subjects.find(
    subject => subject._id === form.subjectId
);

const semester = Number(selectedSubject?.semester);

        try {
            setSaving(true);

            // const res = await API.post("/results/add", {
            //     subjectId: form.subjectId,
            //     studentId: form.studentId,
            //     examType: form.examType,
            //     marksObtained: marks,
            //     maxMarks: maximum,
            //     academicYear: form.academicYear
            // });


            const res = await API.post("/results/add", {
    subjectId: form.subjectId,
    studentId: form.studentId,
    semester: semester,
    examType: form.examType,
    marksObtained: marks,
    maxMarks: maximum,
    academicYear: form.academicYear
});

            setMessage(
                res.data.message || "Result added successfully"
            );

            setForm(prev => ({
                ...prev,
                studentId: "",
                marksObtained: ""
            }));
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to add result"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="p-6">Loading subjects...</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Add Results
            </h1>

            <p className="mt-2 text-gray-600">
                Enter student examination marks.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-8 max-w-3xl border border-blue-100 rounded-lg p-6 space-y-5"
            >
                <div>
                    <label className="block mb-2 font-medium">
                        Select Subject
                    </label>

                    <select
                        name="subjectId"
                        value={form.subjectId}
                        onChange={handleChange}
                        required
                        className="w-full border border-blue-200 rounded-md p-3"
                    >
                        {subjects.length === 0 && (
                            <option value="">
                                No assigned subjects
                            </option>
                        )}

                        {subjects.map(subject => (
                            <option
                                key={subject._id}
                                value={subject._id}
                            >
                                {subject.subjectCode} - {subject.subjectName}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Select Student
                    </label>

                    <select
                        name="studentId"
                        value={form.studentId}
                        onChange={handleChange}
                        required
                        className="w-full border border-blue-200 rounded-md p-3"
                    >
                        <option value="">
                            Select Student
                        </option>

                        {students.map(student => (
                            <option
                                key={student._id}
                                value={student._id}
                            >
                                {student.studentId} - {student.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Exam Type
                    </label>

                    <select
                        name="examType"
                        value={form.examType}
                        onChange={handleChange}
                        className="w-full border border-blue-200 rounded-md p-3"
                    >
                        <option value="Internal">Internal</option>
                        <option value="External">External</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block mb-2 font-medium">
                            Marks Obtained
                        </label>

                        <input
                            type="number"
                            name="marksObtained"
                            value={form.marksObtained}
                            onChange={handleChange}
                            min="0"
                            max={form.maxMarks}
                            required
                            className="w-full border border-blue-200 rounded-md p-3"
                            placeholder="Enter marks"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Maximum Marks
                        </label>

                        <input
                            type="number"
                            name="maxMarks"
                            value={form.maxMarks}
                            onChange={handleChange}
                            min="1"
                            required
                            className="w-full border border-blue-200 rounded-md p-3"
                        />
                    </div>
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Academic Year
                    </label>

                    <input
                        type="text"
                        name="academicYear"
                        value={form.academicYear}
                        onChange={handleChange}
                        required
                        className="w-full border border-blue-200 rounded-md p-3"
                    />
                </div>

                {error && (
                    <p className="text-blue-700">{error}</p>
                )}

                {message && (
                    <p className="text-blue-700">{message}</p>
                )}

                <button
                    type="submit"
                    disabled={saving || subjects.length === 0}
                    className="bg-blue-600 text-white px-6 py-3 rounded-md disabled:opacity-50"
                >
                    {saving ? "Saving..." : "Add Result"}
                </button>
            </form>
        </div>
    );
}

export default AddResults;
