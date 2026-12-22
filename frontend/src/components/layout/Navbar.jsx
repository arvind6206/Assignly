import { Menu } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getInitials } from "../../utils/helpers";

const Navbar = ({ title, onMenuClick }) => {
    const { user } = useAuth();
    const initials = getInitials(user?.name);

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
            {/* Left section */}
            <div className="flex items-center gap-4">
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open sidebar"
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                >
                    <Menu size={24} />
                </button>

                <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
            </div>

            {/* User profile */}
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-600">
                    {initials}
                </div>

                <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-slate-800">
                        {user?.name}
                    </p>

                    <p className="text-xs text-slate-500">
                        {user?.role === "admin" ? "Professor" : "Student"}
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
