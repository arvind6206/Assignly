import { useState } from "react";
import { CalendarClock, Crown, Mail, Users } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useAssignments } from "../../context/AssignmentContext";
import StatusBadge from "../common/StatusBadge";
import ProgressBar from "../common/ProgressBar";
import EmptyState from "../common/EmptyState";
import {
    calculatePercentage,
    formatDateTime,
    formatDeadline,
    getInitials,
    isOverdue
} from "../../utils/helpers";

const SubmissionTracker = ({ assignment }) => {
    const [filter, setFilter] = useState("all");
    const { users } = useAuth();
    const {
        getCourseById,
        getCourseGroups,
        getAssignmentSubmissions,
        getGroupSubmissionRecord,
        getAssignmentProgressStats
    } = useAssignments();

    if (!assignment) return null;

    const usersById = Object.fromEntries(users.map((u) => [u.id, u]));
    const course = getCourseById(assignment.courseId);
    const enrolledIds = course?.enrolledStudents || [];
    const pastDeadline = isOverdue(assignment.deadline);
    const { submittedCount, totalCount, unitLabel } =
        getAssignmentProgressStats(assignment);
    const completion = calculatePercentage(submittedCount, totalCount);

    // Individual drill-down rows
    if (assignment.submissionType === "individual") {
        const assignmentSubs = getAssignmentSubmissions(assignment.id);
        const subByStudent = Object.fromEntries(
            assignmentSubs.map((s) => [s.studentId, s])
        );

        const rows = enrolledIds
            .map((studentId) => usersById[studentId])
            .filter(Boolean)
            .map((student) => {
                const sub = subByStudent[student.id] || null;
                const status = sub
                    ? "submitted"
                    : pastDeadline
                      ? "overdue"
                      : "pending";
                return {
                    student,
                    status,
                    submittedAt: sub?.submittedAt || null
                };
            });

        const pendingRowsCount = rows.filter((r) => r.status !== "submitted").length;
        const filteredRows = rows.filter((row) => {
            if (filter === "all") return true;
            if (filter === "submitted") return row.status === "submitted";
            return row.status !== "submitted";
        });

        return (
            <div className="space-y-5">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                            <CalendarClock size={14} className="text-slate-400" />
                            Due {formatDeadline(assignment.deadline)}
                        </span>
                        <span className="font-semibold text-slate-700">
                            {submittedCount} of {totalCount} {unitLabel} submitted
                        </span>
                    </div>

                    <div className="mt-3">
                        <ProgressBar
                            value={completion}
                            label="Submission progress"
                            color="auto"
                        />
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    {[
                        { key: "all", label: `All (${rows.length})` },
                        { key: "submitted", label: `Submitted (${submittedCount})` },
                        { key: "pending", label: `Not Submitted (${pendingRowsCount})` }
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

                {rows.length === 0 ? (
                    <EmptyState
                        icon={Users}
                        title="No students enrolled"
                        description="Enroll students in this course to track individual submissions."
                    />
                ) : filteredRows.length === 0 ? (
                    <EmptyState
                        icon={Users}
                        title="No students match this filter"
                        description="Switch filters above to inspect other students."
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
                                            ? `Acknowledged ${formatDateTime(submittedAt)}`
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
    }

    // Group assignment drill-down
    const courseGroups = getCourseGroups(assignment.courseId);
    const groupedStudentIds = new Set(
        courseGroups.flatMap((group) => group.memberIds)
    );
    const ungroupedStudents = enrolledIds
        .filter((id) => !groupedStudentIds.has(id))
        .map((id) => usersById[id])
        .filter(Boolean);

    const groupRows = courseGroups.map((group) => {
        const sub = getGroupSubmissionRecord(assignment.id, group.id);
        const status = sub ? "submitted" : pastDeadline ? "overdue" : "pending";
        const leader = usersById[group.leaderId];
        const members = group.memberIds.map((id) => usersById[id]).filter(Boolean);

        return {
            group,
            leader,
            members,
            status,
            submittedAt: sub?.submittedAt || null
        };
    });

    const pendingGroupsCount = groupRows.filter((g) => g.status !== "submitted").length;
    const filteredGroups = groupRows.filter((row) => {
        if (filter === "all") return true;
        if (filter === "submitted") return row.status === "submitted";
        return row.status !== "submitted";
    });

    return (
        <div className="space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                        <CalendarClock size={14} className="text-slate-400" />
                        Due {formatDeadline(assignment.deadline)}
                    </span>
                    <span className="font-semibold text-slate-700">
                        {submittedCount} of {totalCount} groups submitted
                    </span>
                </div>

                <div className="mt-3">
                    <ProgressBar
                        value={completion}
                        label="Group completion"
                        color="auto"
                    />
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                {[
                    { key: "all", label: `All Groups (${groupRows.length})` },
                    { key: "submitted", label: `Submitted (${submittedCount})` },
                    { key: "pending", label: `Not Submitted (${pendingGroupsCount})` }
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

            {groupRows.length === 0 ? (
                <EmptyState
                    icon={Users}
                    title="No groups formed yet"
                    description="Students in this course have not created any groups yet."
                />
            ) : filteredGroups.length === 0 ? (
                <EmptyState
                    icon={Users}
                    title="No groups match this filter"
                    description="Try switching the filter tabs above."
                />
            ) : (
                <div className="space-y-3">
                    {filteredGroups.map(
                        ({ group, leader, members, status, submittedAt }) => (
                            <div
                                key={group.id}
                                className="rounded-xl border border-slate-200 bg-white p-4"
                            >
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900">
                                            {group.name}
                                        </h4>
                                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                                            <Crown size={12} className="text-amber-500" />
                                            Leader: {leader?.name || "Unknown"}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <span className="text-xs text-slate-500">
                                            {submittedAt
                                                ? `Acknowledged by ${leader?.name || "Leader"} on ${formatDateTime(
                                                      submittedAt
                                                  )}`
                                                : "Awaiting leader acknowledgement"}
                                        </span>
                                        <StatusBadge status={status} />
                                    </div>
                                </div>

                                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                                    {members.map((member) => (
                                        <span
                                            key={member.id}
                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                member.id === group.leaderId
                                                    ? "bg-indigo-50 text-indigo-700"
                                                    : "bg-slate-100 text-slate-700"
                                            }`}
                                        >
                                            {member.name}
                                            {member.id === group.leaderId && " (Leader)"}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )
                    )}
                </div>
            )}

            {ungroupedStudents.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                    <p className="text-xs font-bold text-amber-800">
                        Enrolled students not yet in a group ({ungroupedStudents.length})
                    </p>
                    <p className="mt-1 text-xs text-amber-700">
                        {ungroupedStudents.map((s) => s.name).join(", ")}
                    </p>
                </div>
            )}
        </div>
    );
};

export default SubmissionTracker;
