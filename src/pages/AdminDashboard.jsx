import { useAuth } from "../context/AuthContext";
import { LogOut } from "lucide-react";
import toast from "react-hot-toast";

const AdminDashboard = () => {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        try {
            logout();
            toast.success("Logged out successfully");
        } catch {
            toast.error("Unable to logout");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6 sm:p-10">

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Admin Dashboard
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Welcome, {user.name}
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-lg
                        bg-indigo-600 px-5 py-3 text-sm font-medium
                        text-white transition hover:bg-indigo-700"
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </div>

            <div className="mt-8 rounded-xl border border-slate-200
                bg-white p-6">

                <h2 className="text-xl font-semibold">
                    Manage Assignments
                </h2>

                <p className="mt-2 text-slate-500">
                    Your assignment management features will appear here.
                </p>

            </div>

        </div>
    );
};

export default AdminDashboard;