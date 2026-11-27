
import { NavLink } from "react-router-dom";

function TeacherSidebar() {
    const links = [
        { name: "Dashboard", path: "/teacher/dashboard" },
        { name: "My Subjects", path: "/teacher/subjects" },
        { name: "Attendance", path: "/teacher/attendance" },
        { name: "Add Results", path: "/teacher/results" },
        { name: "View Results", path: "/teacher/view-results" }
    ];

    return (
        <aside className="w-full md:w-64 min-h-screen border-r border-blue-100 p-5">
            <h2 className="text-2xl font-bold text-blue-700 mb-8">
                StTeacher
            </h2>

            <nav className="space-y-2">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            `block p-3 rounded-md ${
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-700 hover:bg-blue-50"
                            }`
                        }
                    >
                        {link.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default TeacherSidebar;
