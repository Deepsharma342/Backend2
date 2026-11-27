
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";

function Navbar({ role }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const logoutUrls = {
      admin: "/admin/logout",
      teacher: "/teachers/logout",
      student: "/students/logout",
    };

    try {
      await axios.post(logoutUrls[role]);
    } catch (error) {
      console.error("Logout API error:", error.response?.data || error.message);
    } finally {
      localStorage.removeItem("role");
      localStorage.removeItem("userRole");
      navigate("/login", { replace: true });
    }
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
      <h1 className="text-xl font-bold text-blue-700">StTeacher</h1>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium capitalize text-gray-600">
          {role}
        </span>

        <button
          onClick={handleLogout}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
