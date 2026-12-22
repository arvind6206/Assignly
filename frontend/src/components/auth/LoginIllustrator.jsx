import { CheckCircle2, GraduationCap, ShieldCheck, Users } from "lucide-react";

const highlights = [
    {
        icon: GraduationCap,
        text: "Course-organized assignments & OneDrive submission links"
    },
    {
        icon: Users,
        text: "Individual & group leader acknowledgements with timestamps"
    },
    {
        icon: ShieldCheck,
        text: "Simulated JWT sessions with role-protected dashboards"
    }
];

const LoginIllustration = () => {
    return (
        <div className="hidden flex-col justify-between bg-linear-to-br from-indigo-950 via-indigo-900 to-indigo-600 p-12 text-white lg:flex lg:w-1/2">
            {/* Logo */}
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/15 p-3 backdrop-blur-xs">
                    <GraduationCap size={28} />
                </div>

                <span className="text-2xl font-bold tracking-tight">
                    Assignly
                </span>
            </div>

            {/* Main content */}
            <div className="max-w-md">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-100">
                    <CheckCircle2 size={14} />
                    Academic Assignment Portal
                </div>

                <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
                    Coursework &amp; submissions, streamlined.
                </h1>

                <p className="mt-5 text-base leading-relaxed text-indigo-100/90">
                    Manage semester courses, coordinate student groups, and track
                    every assignment deadline in one unified workspace.
                </p>

                <ul className="mt-8 space-y-3.5">
                    {highlights.map((item) => {
                        const Icon = item.icon;
                        return (
                            <li
                                key={item.text}
                                className="flex items-center gap-3 text-sm text-indigo-100"
                            >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-200">
                                    <Icon size={16} />
                                </span>
                                {item.text}
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Footer */}
            <p className="text-xs text-indigo-200/80">
                Assignly Academic Workspace — Semester Fall 2026
            </p>
        </div>
    );
};

export default LoginIllustration;
