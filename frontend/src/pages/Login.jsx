import { useState } from "react";
import { ArrowRight, GraduationCap, Info } from "lucide-react";
import { useNavigate, Navigate } from "react-router-dom";
import toast from "react-hot-toast";

import users from "../data/user.json";
import { useAuth } from "../context/AuthContext";

import RoleSelector from "../components/auth/RoleSelector";
import UserSelector from "../components/auth/UserSelector";
import LoginIllustration from "../components/auth/LoginIllustrator";

const CURRENT_YEAR = new Date().getFullYear();

const Login = () => {
    const [role, setRole] = useState("student");
    const [selectedUser, setSelectedUser] = useState("");

    const { user, login } = useAuth();
    const navigate = useNavigate();

    const filteredUsers = users.filter(
        (user) => user.role === role
    );

    const handleRoleChange = (newRole) => {
        setRole(newRole);
        setSelectedUser("");
    };

    const handleLogin = (e) => {
        e.preventDefault();

        try {
            const account = filteredUsers.find(
                (user) => user.id === selectedUser
            );

            if (!account) {
                toast.error("Please select a valid account");
                return;
            }

            const loggedInUser = login(account.id);

            if (!loggedInUser) {
                toast.error("Unable to login");
                return;
            }

            toast.success(`Welcome, ${loggedInUser.name}!`);

            navigate(`/${loggedInUser.role}`, { replace: true });

        } catch (error) {
            console.error("Login error:", error);
            toast.error("Something went wrong. Please try again.");
        }
    };

    // Redirect if the user is already logged in
    if (user) {
        return <Navigate to={`/${user.role}`} replace />;
    }

    return (
        <main className="flex min-h-screen">

            <LoginIllustration />

            <div className="flex w-full items-center justify-center
                bg-white px-6 py-10 sm:px-12 lg:w-1/2">

                <div className="w-full max-w-md">

                    {/* Mobile logo */}
                    <div className="mb-10 flex items-center gap-3 lg:hidden">
                        <div className="rounded-xl bg-indigo-600 p-3 text-white">
                            <GraduationCap size={26} />
                        </div>

                        <span className="text-2xl font-bold">
                            Assignly
                        </span>
                    </div>

                    {/* Heading */}
                    <div className="mb-8">
                        <span className="text-sm font-semibold text-indigo-600">
                            YOUR ACADEMIC WORKSPACE
                        </span>

                        <h1 className="mt-3 text-3xl font-bold
                            tracking-tight text-slate-900 sm:text-4xl">
                            Welcome back!
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-slate-500">
                            Select your role and account to access
                            your personalized dashboard.
                        </p>
                    </div>

                    {/* Login form */}
                    <form onSubmit={handleLogin} className="space-y-6">

                        <RoleSelector
                            role={role}
                            onRoleChange={handleRoleChange}
                        />

                        <UserSelector
                            users={filteredUsers}
                            selectedUser={selectedUser}
                            onUserChange={setSelectedUser}
                        />

                        <button
                            type="submit"
                            disabled={!selectedUser}
                            className="flex w-full items-center justify-center
                                gap-2 rounded-xl bg-indigo-600 px-5 py-4
                                text-sm font-semibold text-white
                                shadow-lg shadow-indigo-600/20
                                transition-all hover:bg-indigo-700
                                focus-visible:outline-2
                                focus-visible:outline-offset-2
                                focus-visible:outline-indigo-600
                                disabled:bg-indigo-300 disabled:shadow-none"
                        >
                            Continue to Dashboard
                            <ArrowRight size={19} />
                        </button>
                    </form>

                    {/* Demo information */}
                    <div className="mt-6 flex items-start gap-3
                        rounded-xl border border-slate-200
                        bg-slate-50 p-4">

                        <Info
                            size={19}
                            className="mt-0.5 shrink-0 text-slate-500"
                        />

                        <p className="text-xs leading-relaxed text-slate-500">
                            This is a demo assignment portal.
                            Simply select an account to get started.
                            No password is required.
                        </p>
                    </div>

                    {/* Footer */}
                    <p className="mt-10 text-center text-xs text-slate-400">
                        © {CURRENT_YEAR} Assignly.
                        Built for better learning.
                    </p>

                </div>
            </div>
        </main>
    );
};

export default Login;