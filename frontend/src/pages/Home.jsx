
import { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
    const [message, setMessage] = useState("");

    const handleRestrictedRegistration = (role) => {
        if (role === "admin") {
            setMessage(
                "Admin registration is restricted. Only authorized system administrators can create admin accounts."
            );
        } else {
            setMessage(
                "Teacher registration is restricted. Please contact your university administrator to get your account."
            );
        }
    };

    return (
        <div className="min-h-screen bg-white p-4 md:p-8">
            <div className="max-w-7xl mx-auto border border-blue-200 rounded-2xl overflow-hidden">

                {/* Navbar */}
                <nav className="flex items-center justify-between px-6 py-5 border-b border-blue-100">
                    <Link to="/" className="text-2xl font-bold text-blue-700">
                        StTeacher
                    </Link>

                    <div className="flex items-center gap-6">
                        <Link to="/" className="text-gray-700 hover:text-blue-600">
                            Home
                        </Link>

                        <Link to="/login" className="text-gray-700 hover:text-blue-600">
                            Login
                        </Link>

                        <Link
                            to="/login"
                            className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700"
                        >
                            Get Started
                        </Link>
                    </div>
                </nav>

                {/* University Images */}
                <main className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12">

                    <div className="h-72 md:h-96 rounded-xl overflow-hidden border border-blue-200">
                        <img
                            src="/university.png"
                            alt="University campus"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="h-72 md:h-96 rounded-xl overflow-hidden border border-blue-200">
                        <img
                            src="/university2.png"
                            alt="University campus"
                            className="w-full h-full object-cover object-right"
                        />
                    </div>

                </main>

                {/* Registration Options */}
                <section className="px-8 pb-10 md:px-12">
                    <h2 className="text-2xl font-semibold text-blue-700 text-center mb-6">
                        Create Your Account
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        <Link
                            to="/register"
                            onClick={() => setMessage("")}
                            className="text-center bg-blue-600 text-white p-4 rounded-md hover:bg-blue-700"
                        >
                            Student Registration
                        </Link>

                        <button
                            onClick={() => handleRestrictedRegistration("teacher")}
                            className="border border-blue-200 text-blue-700 p-4 rounded-md hover:bg-blue-50"
                        >
                            Teacher Registration
                        </button>

                        <button
                            onClick={() => handleRestrictedRegistration("admin")}
                            className="border border-blue-200 text-blue-700 p-4 rounded-md hover:bg-blue-50"
                        >
                            Admin Registration
                        </button>

                    </div>

                    {message && (
                        <div className="mt-5 p-4 bg-red-50 border border-red-200 rounded-md text-red-700 text-center">
                            {message}
                        </div>
                    )}
                </section>

            </div>
        </div>
    );
}

export default Home;
