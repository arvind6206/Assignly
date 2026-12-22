import {
    Calendar,
    Clock,
    ExternalLink,
    Pencil,
    Trash2,
    Users,
    Eye
} from "lucide-react";

import Button from "../common/Button";
import ProgressBar from "../common/ProgressBar";
import {
    calculatePercentage,
    formatDate,
    isOverdue
} from "../../utils/helpers";

const AssignmentCard = ({
    assignment,
    submittedCount = 0,
    onEdit,
    onDelete,
    onViewSubmissions
}) => {
    const assignedCount = Array.isArray(assignment.assignedTo)
        ? assignment.assignedTo.length
        : 0;

    const pendingCount = Math.max(0, assignedCount - submittedCount);
    const completion = calculatePercentage(submittedCount, assignedCount);
    const pastDeadline = isOverdue(assignment.dueDate);

    return (
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all duration-150 hover:border-slate-300 hover:shadow-md">
            <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold leading-snug text-slate-900">
                        {assignment.title}
                    </h3>

                    {pastDeadline && pendingCount > 0 && (
                        <span className="shrink-0 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                            Past Due
                        </span>
                    )}
                </div>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {assignment.description}
                </p>

                {/* Dates */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} className="text-slate-400" />
                        Created {formatDate(assignment.createdAt)}
                    </span>

                    <span
                        className={`inline-flex items-center gap-1.5 font-medium ${
                            pastDeadline && pendingCount > 0
                                ? "text-red-600"
                                : "text-slate-600"
                        }`}
                    >
                        <Calendar size={14} />
                        Due {formatDate(assignment.dueDate)}
                    </span>
                </div>

                {/* Submission Metrics */}
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center">
                    <div>
                        <p className="text-xs text-slate-500">Assigned</p>
                        <p className="mt-0.5 text-sm font-bold text-slate-900">
                            {assignedCount}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">Submitted</p>
                        <p className="mt-0.5 text-sm font-bold text-green-600">
                            {submittedCount}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">Pending</p>
                        <p className="mt-0.5 text-sm font-bold text-amber-600">
                            {pendingCount}
                        </p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                    <ProgressBar
                        value={completion}
                        label="Class completion"
                        color="auto"
                    />
                </div>
            </div>

            {/* Footer actions */}
            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                        href={assignment.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                        <ExternalLink size={14} />
                        Google Drive Folder
                    </a>

                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onViewSubmissions(assignment)}
                    >
                        <Eye size={14} />
                        View Submissions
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

                {assignedCount === 0 && (
                    <p className="flex items-center gap-1.5 text-xs text-amber-600">
                        <Users size={13} />
                        No students assigned yet.
                    </p>
                )}
            </div>
        </article>
    );
};

export default AssignmentCard;
