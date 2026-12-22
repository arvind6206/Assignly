import { useState } from "react";
import {
    CalendarClock,
    CheckCircle2,
    ClipboardList,
    ExternalLink
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useAssignments } from "../../context/AssignmentContext";
import ProgressBar from "../common/ProgressBar";
import StatusBadge from "../common/StatusBadge";
import EmptyState from "../common/EmptyState";
import {
    calculatePercentage,
    formatDateTime,
    formatDeadline,
    isOverdue
} from "../../utils/helpers";

const StudentProgress = () => {
    const [statusFilter, setStatusFilter] = useState("all");
    const { users } = useAuth();
    const { courses, myAssignments, getSubmissionRecord } = useAssignments();

    const usersById = Object.fromEntries(users.map((u) => [u.id, u]));
    const coursesById = Object.fromEntries(courses.map((c) => [c.id, c]));

    const enriched = myAssignments.map((assignment) => {
        const submission = getSubmissionRecord(assignment.id);
        const isSubmitted = Boolean(submission);
        const overdue = !isSubmitted && isOverdue(assignment.deadline);
        const status = isSubmitted ? "submitted" : overdue ? "overdue" : "pending";
        const course = coursesById[assignment.courseId];
        const professor = usersById[assignment.createdBy];
        const acknowledger = submission?.acknowledgedBy
            ? usersById[submission.acknowledgedBy]
            : null;

        return {
            assignment,
            submission,
            status,
            courseCode: course?.code,
            professorName: professor?.name || "Professor",
            acknowledgerName: acknowledger?.name || "Leader"
        };
    });

    const total = enriched.length;
    const submittedCount = enriched.filter((i) => i.status === "submitted").length;
    const pendingCount = enriched.filter((i) => i.status === "pending").length;
    const overdueCount = enriched.filter((i) => i.status === "overdue").length;
    const progressPercent = calculatePercentage(submittedCount, total);

    const filtered = enriched.filter((item) =>
        statusFilter === "all" ? true : item.status === statusFilter
    );

    return (
        <div className="space-y-6">
            {/* Overall Progress Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            Overall Academic Progress
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            You have completed {submittedCount} out of {total}{" "}
                            {total === 1 ? "assignment" : "assignments"} across{" "}
                            {courses.length}{" "}
                            {courses.length === 1 ? "course" : "courses"}.
                        </p>
                    </div>

                    <span className="inline-flex w-fit items-center rounded-xl bg-indigo-50 px-4 py-2 text-xl font-extrabold text-indigo-600">
                        {progressPercent}%
                    </span>
                </div>

                <div className="mt-5">
                    <ProgressBar
                        value={progressPercent}
                        showPercentage={false}
                        color="auto"
                    />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-green-100 bg-green-50/70 p-4">
                        <p className="text-xs font-semibold text-green-700">Submitted</p>
                        <p className="mt-1 text-2xl font-bold text-green-800">
                            {submittedCount}
                        </p>
                    </div>

                    <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-4">
                        <p className="text-xs font-semibold text-amber-700">Pending</p>
                        <p className="mt-1 text-2xl font-bold text-amber-800">
                            {pendingCount}
                        </p>
                    </div>

                    <div className="rounded-xl border border-red-100 bg-red-50/70 p-4">
                        <p className="text-xs font-semibold text-red-700">Overdue</p>
                        <p className="mt-1 text-2xl font-bold text-red-800">
                            {overdueCount}
                        </p>
                    </div>
                </div>
            </section>

            {/* Assignment Breakdown */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-lg font-bold text-slate-900">
                        Assignment Status Breakdown
                    </h2>

                    <div className="flex flex-wrap gap-2">
                        {[
                            { key: "all", label: `All (${total})` },
                            { key: "submitted", label: `Submitted (${submittedCount})` },
                            { key: "pending", label: `Pending (${pendingCount})` },
                            { key: "overdue", label: `Overdue (${overdueCount})` }
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setStatusFilter(tab.key)}
                                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                                    statusFilter === tab.key
                                        ? "bg-indigo-600 text-white"
                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {total === 0 ? (
                    <EmptyState
                        icon={ClipboardList}
                        title="No assignments yet"
                        description="Enroll in courses to track your assignment progress."
                    />
                ) : filtered.length === 0 ? (
                    <EmptyState
                        icon={CheckCircle2}
                        title={`No ${statusFilter} assignments`}
                        description="Try switching the filter above to view other assignments."
                    />
                ) : (
                    <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                        {filtered.map(
                            ({
                                assignment,
                                submission,
                                status,
                                courseCode,
                                professorName,
                                acknowledgerName
                            }) => (
                                <div
                                    key={assignment.id}
                                    className="flex flex-col gap-3 p-4 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            {courseCode && (
                                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                                                    {courseCode}
                                                </span>
                                            )}
                                            <h3 className="text-sm font-bold text-slate-900">
                                                {assignment.title}
                                            </h3>
                                            <StatusBadge status={status} />
                                        </div>

                                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                                            <span>{professorName}</span>
                                            <span className="capitalize">
                                                {assignment.submissionType}
                                            </span>
                                            <span className="inline-flex items-center gap-1">
                                                <CalendarClock size={12} />
                                                Due {formatDeadline(assignment.deadline)}
                                            </span>
                                            {submission?.submittedAt && (
                                                <span className="font-medium text-green-700">
                                                    {assignment.submissionType === "group"
                                                        ? `Acknowledged by ${acknowledgerName} on ${formatDateTime(
                                                              submission.submittedAt
                                                          )}`
                                                        : `Acknowledged ${formatDateTime(
                                                              submission.submittedAt
                                                          )}`}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <a
                                        href={assignment.oneDriveLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline"
                                    >
                                        <ExternalLink size={13} />
                                        OneDrive Link
                                    </a>
                                </div>
                            )
                        )}
                    </div>
                )}
            </section>
        </div>
    );
};

export default StudentProgress;
