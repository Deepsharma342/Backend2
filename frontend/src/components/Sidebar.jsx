
import { NavLink } from "react-router-dom";

function Sidebar({ role }) {
  const menus = {
    admin: [
      { name: "Dashboard", path: "/admin/dashboard" },
      { name: "Students", path: "/admin/students" },
      { name: "Teachers", path: "/admin/teachers" },
      { name: "Courses", path: "/admin/courses" },
      { name: "Subjects", path: "/admin/subjects" },
      { name: "Assign Subjects", path: "/admin/assign-subjects" },
      { name: "Attendance", path: "/admin/attendance" },
      { name: "Results", path: "/admin/results" },
    ],
    teacher: [
      { name: "Dashboard", path: "/teacher/dashboard" },
      { name: "My Subjects", path: "/teacher/subjects" },
      { name: "Attendance", path: "/teacher/attendance" },
      { name: "Add Results", path: "/teacher/results" },
      { name: "View Results", path: "/teacher/view-results" },
    ],
    student: [
      { name: "Dashboard", path: "/student/dashboard" },
      { name: "My Subjects", path: "/student/subjects" },
      { name: "My Profile", path: "/student/profile" },
      { name: "My Results", path: "/student/results" },
      { name: "My Attendance", path: "/student/attendance" },
    ],
  };

  return (
    <aside className="min-h-screen w-64 shrink-0 border-r border-gray-200 bg-white p-4">
      <h2 className="mb-6 px-3 text-lg font-semibold capitalize text-gray-700">
        {role} Panel
      </h2>

      <nav className="space-y-2">
        {menus[role]?.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block rounded-md px-4 py-3 text-sm font-medium ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
