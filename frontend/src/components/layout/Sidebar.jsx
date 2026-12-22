import {
    GraduationCap,
    BookOpen,
    ClipboardList,
    Users,
    ChartNoAxesCombined,
    LogOut,
    X
} from "lucide-react";

import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const adminLinks = [
    {
        name: "My Courses",
        path: "/admin",
        matchPrefix: "/admin/courses",
        icon: BookOpen
    },
    {
        name: "All Assignments",
        path: "/admin/assignments",
        icon: ClipboardList
    },
    {
        name: "Students",
        path: "/admin/students",
        icon: Users
    }
];

const studentLinks = [
    {
        name: "My Courses",
        path: "/student",
        matchPrefix: "/student/courses",
        icon: BookOpen
    },
    {
        name: "My Assignments",
        path: "/student/assignments",
        icon: ClipboardList
    },
    {
        name: "Groups",
        path: "/student/groups",
        icon: Users
    },
    {
        name: "My Progress",
        path: "/student/progress",
        icon: ChartNoAxesCombined
    }
];

const Sidebar = ({ isOpen, onClose }) => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const links = user?.role === "admin" ? adminLinks : studentLinks;

    const handleLogout = () => {
        try {
            logout();
            toast.success("Logged out successfully");
        } catch {
            toast.error("Unable to logout");
        }
    };

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
                    aria-hidden="true"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
                            <GraduationCap size={25} />
                        </div>

                        <span className="text-xl font-bold tracking-tight text-slate-900">
                            Assignly
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close sidebar"
                        className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 lg:hidden"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto px-4 py-6">
                    <p className="mb-4 px-3 text-xs font-semibold tracking-wider text-slate-400">
                        WORKSPACE
                    </p>

                    <div className="space-y-1.5">
                        {links.map((link) => {
                            const Icon = link.icon;
                            const prefixMatch =
                                link.matchPrefix &&
                                location.pathname.startsWith(link.matchPrefix);

                            return (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    end
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                                            isActive || prefixMatch
                                                ? "bg-indigo-50 text-indigo-600"
                                                : "text-slate-600 hover:bg-slate-100"
                                        }`
                                    }
                                >
                                    <Icon size={20} />
                                    {link.name}
                                </NavLink>
                            );
                        })}
                    </div>
                </nav>

                {/* Logout */}
                <div className="border-t border-slate-200 p-4">
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
