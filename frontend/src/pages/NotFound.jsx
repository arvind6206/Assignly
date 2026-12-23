   import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

import { useAuth } from "../context/AuthContext";

const NotFound = () => {
    const { user } = useAuth();
    const targetPath = user ? `/${user.role}` : "/";
    const targetLabel = user ? "Back to Dashboard" : "Back to Login";

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 py-12 text-center">
            <div className="mb-5 rounded-2xl bg-indigo-50 p-4 text-indigo-600">
                <Compass size={36} />
            </div>

            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                404 — Page Not Found
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                We couldn&apos;t find that page
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
                The route you entered does not exist or may have been moved. Return to
                your workspace to continue managing assignments.
            </p>

            <Link
                to={targetPath}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
                <ArrowLeft size={17} />
                {targetLabel}
            </Link>
        </main>
    );
};

export default NotFound;
