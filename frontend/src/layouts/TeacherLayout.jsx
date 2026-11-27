
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import TeacherSidebar from "../components/TeacherSidebar";

function TeacherLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar role="teacher" />

            <div className="flex flex-1">
                <TeacherSidebar />

                <main className="flex-1 min-w-0 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default TeacherLayout;
