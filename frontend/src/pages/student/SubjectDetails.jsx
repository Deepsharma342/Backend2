
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/axios";

function SubjectDetails() {
    const { subjectId } = useParams();

    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const response = await API.get(
                    `/students/subjects/${subjectId}`
                );

                setDetails(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load subject details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [subjectId]);

    if (loading) return <p className="p-6">Loading subject details...</p>;

    if (error) return <p className="p-6 text-blue-700">{error}</p>;

    const subject = details?.subject;
    const attendance = details?.attendanceSummary;
    const history = details?.attendanceHistory || [];
    const results = details?.results || [];

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Subject Details
            </h1>

            {subject && (
                <div className="mt-6 border border-blue-100 rounded-lg p-5">
                    <h2 className="text-xl font-semibold text-blue-700">
                        {subject.subjectCode} - {subject.subjectName}
                    </h2>

                    <p className="mt-3">
                        <strong>Teacher:</strong>{" "}
                        {subject.assignedTeacher?.name || "—"}
                    </p>

                    <p className="mt-2">
                        <strong>Course:</strong>{" "}
                        {subject.course?.courseCode || "—"}
                    </p>

                    <p className="mt-2">
                        <strong>Semester:</strong> {subject.semester ?? "—"}
                    </p>
                </div>
            )}

            <div className="mt-6 border border-blue-100 rounded-lg p-5">
                <h2 className="text-xl font-semibold text-blue-700">
                    Attendance Summary
                </h2>

                <p className="mt-3">
                    <strong>Total Classes:</strong>{" "}
                    {attendance?.totalClasses ?? 0}
                </p>

                <p className="mt-2">
                    <strong>Attended:</strong>{" "}
                    {attendance?.attendedClasses ?? 0}
                </p>

                <p className="mt-2">
                    <strong>Absent:</strong>{" "}
                    {attendance?.absentClasses ?? 0}
                </p>

                <p className="mt-2">
                    <strong>Attendance:</strong>{" "}
                    {attendance?.attendancePercentage ?? 0}%
                </p>
            </div>

            <div className="mt-6">
                <h2 className="text-xl font-semibold text-blue-700 mb-4">
                    Attendance History
                </h2>

                {history.length === 0 ? (
                    <p className="text-gray-600">No attendance records.</p>
                ) : (
                    history.map((item, index) => (
                        <div
                            key={item._id || index}
                            className="border-b border-blue-100 p-4"
                        >
                            <strong>
                                {new Date(item.date).toLocaleDateString()}
                            </strong>
                            <span className="ml-4">{item.status}</span>
                        </div>
                    ))
                )}
            </div>

            <div className="mt-6">
                <h2 className="text-xl font-semibold text-blue-700 mb-4">
                    Results
                </h2>

                {results.length === 0 ? (
                    <p className="text-gray-600">No published results.</p>
                ) : (
                    results.map((result) => (
                        <div
                            key={result._id}
                            className="border border-blue-100 rounded-lg p-4 mb-3"
                        >
                            <p>
                                <strong>Exam:</strong> {result.examType}
                            </p>
                            <p className="mt-2">
                                <strong>Marks:</strong>{" "}
                                {result.marksObtained} / {result.maxMarks}
                            </p>
                            <p className="mt-2">
                                <strong>Academic Year:</strong>{" "}
                                {result.academicYear}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default SubjectDetails;
