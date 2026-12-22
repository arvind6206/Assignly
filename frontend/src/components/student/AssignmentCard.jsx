import {
    AlertTriangle,
    CalendarClock,
    CheckCircle2,
    Crown,
    ExternalLink,
    UserCheck,
    Users
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";
import {
    formatDateTime,
    formatDeadline,
    isOverdue
} from "../../utils/helpers";

const AssignmentCard = ({
    assignment,
    courseCode,
    professorName,
    group = null,
    submissionRecord = null,
    onRequestSubmit,
    onOpenGroupModal
}) => {
    const { user, users } = useAuth();
    const usersById = Object.fromEntries(users.map((u) => [u.id, u]));

    const isGroupAssignment = assignment.submissionType === "group";
    const isSubmitted = Boolean(submissionRecord);
    const pastDue = !isSubmitted && isOverdue(assignment.deadline);
    const displayStatus = isSubmitted
        ? "submitted"
        : pastDue
          ? "overdue"
          : "pending";

    const leader = group ? usersById[group.leaderId] : null;
    const isLeader = Boolean(group && user && group.leaderId === user.id);
    const acknowledgerName = submissionRecord?.acknowledgedBy
        ? usersById[submissionRecord.acknowledgedBy]?.name || leader?.name || "Leader"
        : leader?.name || "Leader";

    return (
        <article
            className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-all duration-150 hover:shadow-md ${
                pastDue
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
                                isGroupAssignment
                                    ? "border-violet-200 bg-violet-50 text-violet-700"
                                    : "border-indigo-200 bg-indigo-50 text-indigo-700"
                            }`}
                        >
                            {isGroupAssignment ? (
                                <Users size={12} />
                            ) : (
                                <UserCheck size={12} />
                            )}
                            {isGroupAssignment ? "Group" : "Individual"}
                        </span>
                    </div>

                    <StatusBadge status={displayStatus} />
                </div>

                {/* Title & description */}
                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
                    {assignment.title}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {assignment.description}
                </p>

                {/* Metadata box */}
                <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                    {professorName && (
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-500">Professor</span>
                            <span className="font-semibold text-slate-800">
                                {professorName}
                            </span>
                        </div>
                    )}

                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                            <CalendarClock size={13} />
                            Deadline
                        </span>
                        <span
                            className={`font-semibold ${
                                pastDue ? "text-red-600" : "text-slate-800"
                            }`}
                        >
                            {formatDeadline(assignment.deadline)}
                        </span>
                    </div>

                    {isGroupAssignment && group && (
                        <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2">
                            <span className="inline-flex items-center gap-1 text-slate-500">
                                <Crown size={13} className="text-amber-500" />
                                Group ({group.name})
                            </span>
                            <span className="font-semibold text-slate-800">
                                Leader: {leader?.name || "Unknown"}
                            </span>
                        </div>
                    )}

                    {isSubmitted && submissionRecord?.submittedAt && (
                        <div className="border-t border-slate-200/70 pt-2 text-green-700">
                            <p className="font-semibold">
                                {isGroupAssignment
                                    ? `Acknowledged by ${acknowledgerName} on ${formatDateTime(
                                          submissionRecord.submittedAt
                                      )}`
                                    : `Acknowledged on ${formatDateTime(
                                          submissionRecord.submittedAt
                                      )}`}
                            </p>
                        </div>
                    )}
                </div>

                {/* No Group Prompt for Group Assignments */}
                {isGroupAssignment && !group && (
                    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                        <div className="flex items-start gap-2">
                            <AlertTriangle
                                size={15}
                                className="mt-0.5 shrink-0 text-amber-600"
                            />
                            <p className="leading-relaxed font-medium">
                                You are not part of any group. Create or join one to submit
                                this assignment.
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer Actions */}
            <div className="mt-5 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                <a
                    href={assignment.oneDriveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-indigo-600 transition-colors hover:border-indigo-200 hover:bg-indigo-50"
                >
                    <ExternalLink size={14} />
                    Open OneDrive Link
                </a>

                {isGroupAssignment && !group ? (
                    <Button
                        variant="primary"
                        fullWidth
                        onClick={() => onOpenGroupModal(assignment.courseId)}
                    >
                        <Users size={16} />
                        Create or Join Group
                    </Button>
                ) : isSubmitted ? (
                    <Button variant="secondary" disabled fullWidth>
                        <CheckCircle2 size={16} className="text-green-600" />
                        {isGroupAssignment
                            ? `Acknowledged by ${acknowledgerName}`
                            : "Submission Acknowledged"}
                    </Button>
                ) : isGroupAssignment && !isLeader ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center text-xs font-medium text-slate-600">
                        Waiting for group leader (
                        <span className="font-semibold text-slate-800">
                            {leader?.name || "Leader"}
                        </span>
                        ) to acknowledge
                    </div>
                ) : (
                    <Button
                        variant="primary"
                        fullWidth
                        onClick={() => onRequestSubmit(assignment, group)}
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
