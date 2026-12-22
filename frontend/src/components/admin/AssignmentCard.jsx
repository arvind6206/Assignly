import {
    CalendarClock,
    ExternalLink,
    Pencil,
    Trash2,
    UserCheck,
    Users,
    Eye
} from "lucide-react";

import Button from "../common/Button";
import ProgressBar from "../common/ProgressBar";
import {
    calculatePercentage,
    formatDeadline,
    isOverdue
} from "../../utils/helpers";

const AssignmentCard = ({
    assignment,
    courseCode,
    progressStats,
    onEdit,
    onDelete,
    onViewSubmissions
}) => {
    const {
        submittedCount = 0,
        totalCount = 0,
        unitLabel = "students"
    } = progressStats || {};

    const pendingCount = Math.max(0, totalCount - submittedCount);
    const completion = calculatePercentage(submittedCount, totalCount);
    const pastDeadline = isOverdue(assignment.deadline);
    const isGroup = assignment.submissionType === "group";

    return (
        <article
            className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-all duration-150 hover:shadow-md ${
                pastDeadline && pendingCount > 0
                    ? "border-red-200 hover:border-red-300"
                    : "border-slate-200 hover:border-slate-300"
            }`}
        >
            <div>
                {/* Top badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                        {courseCode && (
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                                {courseCode}
                            </span>
                        )}

                        <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                isGroup
                                    ? "border-violet-200 bg-violet-50 text-violet-700"
                                    : "border-indigo-200 bg-indigo-50 text-indigo-700"
                            }`}
                        >
                            {isGroup ? <Users size={12} /> : <UserCheck size={12} />}
                            {isGroup ? "Group" : "Individual"}
                        </span>
                    </div>

                    {pastDeadline && pendingCount > 0 && (
                        <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                            Past Deadline
                        </span>
                    )}
                </div>

                {/* Title & description */}
                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
                    {assignment.title}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {assignment.description}
                </p>

                {/* Deadline */}
                <div className="mt-4 flex items-center gap-1.5 text-xs">
                    <CalendarClock
                        size={14}
                        className={
                            pastDeadline && pendingCount > 0
                                ? "text-red-600"
                                : "text-slate-400"
                        }
                    />
                    <span
                        className={`font-semibold ${
                            pastDeadline && pendingCount > 0
                                ? "text-red-600"
                                : "text-slate-700"
                        }`}
                    >
                        Due {formatDeadline(assignment.deadline)}
                    </span>
                </div>

                {/* Summary Counts */}
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center">
                    <div>
                        <p className="text-[11px] text-slate-500">
                            Total {unitLabel}
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-slate-900">
                            {totalCount}
                        </p>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-500">Submitted</p>
                        <p className="mt-0.5 text-sm font-bold text-green-600">
                            {submittedCount}
                        </p>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-500">Pending</p>
                        <p className="mt-0.5 text-sm font-bold text-amber-600">
                            {pendingCount}
                        </p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                    <ProgressBar
                        value={completion}
                        label={`${submittedCount} of ${totalCount} ${unitLabel} submitted`}
                        color="auto"
                    />
                </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                        href={assignment.oneDriveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                        <ExternalLink size={14} />
                        OneDrive Link
                    </a>

                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onViewSubmissions(assignment)}
                    >
                        <Eye size={14} />
                        View Tracking
                    </Button>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        fullWidth
                        onClick={() => onEdit(assignment)}
                    >
                        <Pencil size={14} />
                        Edit
                    </Button>

                    <Button
                        variant="outline"
                        size="sm"
                        fullWidth
                        onClick={() => onDelete(assignment)}
                        className="text-red-600 hover:border-red-200 hover:bg-red-50"
                    >
                        <Trash2 size={14} />
                        Delete
                    </Button>
                </div>
            </div>
        </article>
    );
};

export default AssignmentCard;
