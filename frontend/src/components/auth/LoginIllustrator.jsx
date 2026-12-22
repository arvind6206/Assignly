import { GraduationCap } from "lucide-react";

const LoginIllustration = () => {
    return (
        <div className="hidden lg:flex lg:w-1/2 flex-col 
            justify-between bg-linear-to-br from-indigo-950 
            to-indigo-600 p-12 text-white">

            {/* Logo */}
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/15 p-3">
                    <GraduationCap size={28} />
                </div>

                <span className="text-2xl font-bold tracking-tight">
                    Assignly
                </span>
            </div>

            {/* Main content */}
            <div className="max-w-md">
                <GraduationCap
                    size={80}
                    strokeWidth={1.2}
                    className="mb-8 text-indigo-200"
                />

                <h1 className="text-5xl font-bold leading-tight">
                    Learning made simpler.
                </h1>

                <p className="mt-6 text-lg leading-relaxed text-indigo-200">
                    Manage assignments, stay organized, and track
                    your academic progress — all in one place.
                </p>
            </div>

            {/* Footer */}
            <p className="text-sm text-indigo-200">
                Your academic workspace.
            </p>
        </div>
    );
};

export default LoginIllustration;