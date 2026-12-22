import { ArrowRight, BookOpen, ClipboardList, Users } from "lucide-react";
import ProgressBar from "./ProgressBar";

const accentThemes = {
    indigo: {
        banner: "from-indigo-600 to-indigo-500",
        badge: "bg-indigo-50 text-indigo-700 border-indigo-200"
    },
    violet: {
        banner: "from-violet-600 to-purple-500",
        badge: "bg-violet-50 text-violet-700 border-violet-200"
    },
    emerald: {
        banner: "from-emerald-600 to-teal-500",
        badge: "bg-emerald-50 text-emerald-700 border-emerald-200"
    },
    amber: {
        banner: "from-amber-600 to-orange-500",
        badge: "bg-amber-50 text-amber-700 border-amber-200"
    }
};

const CourseCard = ({
    course,
    subtitle,
    assignmentCount = 0,
    secondaryMetricLabel,
    secondaryMetricValue,
    progress = 0,
    progressLabel = "Completion",
    badgeText,
    onClick
}) => {
    const theme = accentThemes[course.color] || accentThemes.indigo;

    return (
        <button
            type="button"
            onClick={onClick}
            className="group flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
            <div>
                {/* Accent Header Strip */}
                <div className={`h-2 w-full bg-linear-to-r ${theme.banner}`} />

                <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${theme.badge}`}
                        >
                            <BookOpen size={12} />
                            {course.code}
                        </span>

                        <span className="text-xs font-medium text-slate-500">
                            {badgeText || course.semester}
                        </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-600">
                        {course.title}
                    </h3>

                    {subtitle && (
                        <p className="mt-1 text-xs font-medium text-slate-500">
                            {subtitle}
                        </p>
                    )}

                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                        {course.description}
                    </p>
                </div>
            </div>

            <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4">
                <div className="mb-3 flex items-center justify-between text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                        <ClipboardList size={14} className="text-slate-400" />
                        {assignmentCount}{" "}
                        {assignmentCount === 1 ? "Assignment" : "Assignments"}
                    </span>

                    {secondaryMetricLabel && (
                        <span className="inline-flex items-center gap-1.5 font-medium">
                            <Users size={14} className="text-slate-400" />
                            {secondaryMetricValue} {secondaryMetricLabel}
                        </span>
                    )}
                </div>

                <ProgressBar value={progress} label={progressLabel} size="sm" color="auto" />

                <div className="mt-3 flex items-center justify-end gap-1 text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
                    Open Course Assignments
                    <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5"
                    />
                </div>
            </div>
        </button>
    );
};

export default CourseCard;
