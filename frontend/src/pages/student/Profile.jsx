
import { useEffect, useState } from "react";
import API from "../../api/axios";

function Profile() {
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get("/students/profile");

                const student = response.data.student;

                setProfile({
                    name: student.name || "",
                    email: student.email || "",
                    phone: student.phone || "",
                    address: student.address || ""
                });
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const response = await API.put(
                "/students/profile",
                profile
            );

            const student = response.data.student;

            setProfile({
                name: student.name || "",
                email: student.email || "",
                phone: student.phone || "",
                address: student.address || ""
            });

            setMessage("Profile updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update profile."
            );
        }
    };

    if (loading) {
        return <p className="p-6">Loading profile...</p>;
    }

    return (
        <div className="p-6 max-w-3xl">
            <h1 className="text-3xl font-bold text-blue-700">
                My Profile
            </h1>

            <p className="mt-2 text-gray-600">
                View and update your personal information.
            </p>

            {message && (
                <p className="mt-4 p-3 bg-blue-50 text-blue-700">
                    {message}
                </p>
            )}

            {error && (
                <p className="mt-4 p-3 bg-blue-50 text-blue-700">
                    {error}
                </p>
            )}

            <form
                onSubmit={handleSubmit}
                className="mt-6 border border-blue-100 rounded-lg p-6 space-y-5"
            >
                <div>
                    <label className="block mb-2 font-medium">
                        Full Name
                    </label>

                    <input
                        type="text"
                        name="name"
                        value={profile.name}
                        onChange={handleChange}
                        required
                        className="w-full border border-blue-100 rounded-lg p-3 outline-none focus:border-blue-500"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleChange}
                        required
                        className="w-full border border-blue-100 rounded-lg p-3 outline-none focus:border-blue-500"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Phone
                    </label>

                    <input
                        type="text"
                        name="phone"
                        value={profile.phone}
                        onChange={handleChange}
                        className="w-full border border-blue-100 rounded-lg p-3 outline-none focus:border-blue-500"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Address
                    </label>

                    <textarea
                        name="address"
                        value={profile.address}
                        onChange={handleChange}
                        rows="3"
                        className="w-full border border-blue-100 rounded-lg p-3 outline-none focus:border-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                    Save Changes
                </button>
            </form>
        </div>
    );
}

export default Profile;
