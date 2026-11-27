
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function StudentLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="student" />

      <div className="flex">
        <Sidebar role="student" />

        <main className="min-w-0 flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default StudentLayout;
