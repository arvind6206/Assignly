import {
    Calendar,
    CheckCircle2,
    ExternalLink,
    UserCheck
} from "lucide-react";

import users from "../../data/user.json";
import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";
import {
    formatDate,
    formatDateTime,
    isOverdue
} from "../../utils/helpers";

const professorsById = Object.fromEntries(
    users.filter((u) => u.role === "admin").map((u) => [u.id, u])
);

const AssignmentCard = ({
    assignment,
    submissionRecord = null,
    onRequestSubmit
}) => {
    const isSubmitted = Boolean(submissionRecord);
    const pastDue = !isSubmitted && isOverdue(assignment.dueDate);
    const displayStatus = isSubmitted
        ? "submitted"
        : pastDue
          ? "overdue"
          : "pending";

    const professor = professorsById[assignment.createdBy];
    const professorName = professor?.name || "Professor";

    return (
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all duration-150 hover:border-slate-300 hover:shadow-md">
            <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold leading-snug text-slate-900">
                        {assignment.title}
                    </h3>
                    <StatusBadge status={displayStatus} />
                </div>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {assignment.description}
                </p>

                {/* Metadata */}
                <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                            <UserCheck size={14} className="text-slate-400" />
                            Professor
                        </span>
                        <span className="font-semibold text-slate-800">
                            {professorName}
                        </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                            <Calendar size={14} className="text-slate-400" />
                            Due Date
                        </span>
                        <span
                            className={`font-semibold ${
                                pastDue ? "text-red-600" : "text-slate-800"
                            }`}
                        >
                            {formatDate(assignment.dueDate)}
                        </span>
                    </div>

                    {isSubmitted && submissionRecord?.submittedAt && (
                        <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2">
                            <span className="text-slate-500">Submitted On</span>
                            <span className="font-medium text-green-700">
                                {formatDateTime(submissionRecord.submittedAt)}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                <a
                    href={assignment.driveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-indigo-600 transition-colors hover:border-indigo-200 hover:bg-indigo-50"
                >
                    <ExternalLink size={14} />
                    Open Google Drive Submission Link
                </a>

                {isSubmitted ? (
                    <Button variant="secondary" disabled fullWidth>
                        <CheckCircle2 size={16} className="text-green-600" />
                        Submission Confirmed
                    </Button>
                ) : (
                    <Button
                        variant="primary"
                        fullWidth
                        onClick={() => onRequestSubmit(assignment)}
                    >
                        <CheckCircle2 size={16} />
                        Yes, I have submitted
                    </Button>
                )}
            </div>
        </article>
    );
};

export default AssignmentCard;
