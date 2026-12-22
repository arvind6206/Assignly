import { useState } from "react";
import { Users, Calendar, Mail } from "lucide-react";

import users from "../../data/user.json";
import { useAssignments } from "../../context/AssignmentContext";
import StatusBadge from "../common/StatusBadge";
import ProgressBar from "../common/ProgressBar";
import EmptyState from "../common/EmptyState";
import {
    calculatePercentage,
    formatDate,
    formatDateTime,
    getInitials
} from "../../utils/helpers";

const allStudents = users.filter((user) => user.role === "student");

const SubmissionTracker = ({ assignment }) => {
    const [filter, setFilter] = useState("all");
    const { getSubmissionRecord } = useAssignments();

    if (!assignment) return null;

    const assignedStudents = allStudents.filter((student) =>
        assignment.assignedTo.includes(student.id)
    );

    const rows = assignedStudents.map((student) => {
        const submission = getSubmissionRecord(assignment.id, student.id);
        return {
            student,
            status: submission ? "submitted" : "pending",
            submittedAt: submission?.submittedAt || null
        };
    });

    const submittedCount = rows.filter((r) => r.status === "submitted").length;
    const pendingCount = rows.length - submittedCount;
    const completion = calculatePercentage(submittedCount, rows.length);

    const filteredRows = rows.filter((row) => {
        if (filter === "all") return true;
        return row.status === filter;
    });

    return (
        <div className="space-y-5">
            {/* Assignment Summary */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                        <Calendar size={14} className="text-slate-400" />
                        Due {formatDate(assignment.dueDate)}
                    </span>

                    <span className="text-xs font-semibold text-slate-700">
                        {submittedCount} of {rows.length} submitted
                    </span>
                </div>

                <div className="mt-3">
                    <ProgressBar
                        value={completion}
                        label="Class completion"
                        color="auto"
                    />
                </div>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
                {[
                    { key: "all", label: `All (${rows.length})` },
                    { key: "submitted", label: `Submitted (${submittedCount})` },
                    { key: "pending", label: `Pending (${pendingCount})` }
                ].map((tab) => (
                    <button
                        key={tab.key}
                        type="button"
                        onClick={() => setFilter(tab.key)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            filter === tab.key
                                ? "bg-indigo-600 text-white"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Student list */}
            {rows.length === 0 ? (
                <EmptyState
                    icon={Users}
                    title="No students assigned"
                    description="Edit this assignment to allocate students and track their submissions."
                />
            ) : filteredRows.length === 0 ? (
                <EmptyState
                    icon={Users}
                    title={`No ${filter} submissions`}
                    description="No students match the selected filter."
                />
            ) : (
                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
                    {filteredRows.map(({ student, status, submittedAt }) => (
                        <div
                            key={student.id}
                            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-600">
                                    {getInitials(student.name)}
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-slate-900">
                                        {student.name}
                                    </p>
                                    <p className="flex items-center gap-1 truncate text-xs text-slate-500">
                                        <Mail size={12} className="shrink-0" />
                                        {student.email}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                                <span className="text-xs text-slate-500">
                                    {submittedAt
                                        ? `Submitted ${formatDateTime(submittedAt)}`
                                        : "Not submitted yet"}
                                </span>

                                <StatusBadge status={status} />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SubmissionTracker;
