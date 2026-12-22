import { useState } from "react";
import { Calendar, Eye, Mail, Search, Users } from "lucide-react";

import users from "../data/user.json";
import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import ProgressBar from "../components/common/ProgressBar";
import StatusBadge from "../components/common/StatusBadge";
import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import {
    calculatePercentage,
    formatDate,
    formatDateTime,
    getInitials,
    isOverdue
} from "../utils/helpers";

const allStudents = users.filter((user) => user.role === "student");

const AdminStudents = () => {
    const { myAssignments, getSubmissionRecord } = useAssignments();

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedAssignmentId, setSelectedAssignmentId] = useState("all");
    const [selectedStudent, setSelectedStudent] = useState(null);

    const relevantAssignments =
        selectedAssignmentId === "all"
            ? myAssignments
            : myAssignments.filter((item) => item.id === selectedAssignmentId);

    const studentSummaries = allStudents
        .map((student) => {
            const assignedTasks = relevantAssignments.filter((assignment) =>
                assignment.assignedTo.includes(student.id)
            );

            let submitted = 0;
            let overdue = 0;
            let pending = 0;

            const details = assignedTasks.map((assignment) => {
                const submission = getSubmissionRecord(assignment.id, student.id);
                const isSubmitted = Boolean(submission);
                const pastDue = !isSubmitted && isOverdue(assignment.dueDate);
                const status = isSubmitted
                    ? "submitted"
                    : pastDue
                      ? "overdue"
                      : "pending";

                if (status === "submitted") submitted += 1;
                else if (status === "overdue") overdue += 1;
                else pending += 1;

                return {
                    assignment,
                    status,
                    submittedAt: submission?.submittedAt || null
                };
            });

            return {
                student,
                assignedCount: assignedTasks.length,
                submitted,
                pending,
                overdue,
                completion: calculatePercentage(submitted, assignedTasks.length),
                details
            };
        })
        .filter((entry) => {
            const query = searchQuery.trim().toLowerCase();
            const matchesSearch =
                !query ||
                entry.student.name.toLowerCase().includes(query) ||
                entry.student.email.toLowerCase().includes(query);

            if (!matchesSearch) return false;

            if (selectedAssignmentId !== "all") {
                return entry.assignedCount > 0;
            }

            return true;
        });

    const activeStudentSummary = selectedStudent
        ? studentSummaries.find((s) => s.student.id === selectedStudent.id) || null
        : null;

    return (
        <DashboardLayout title="Students">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Student Tracking
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Monitor individual student progress across your assigned coursework.
                </p>
            </div>

            {/* Filters */}
            <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-xs">
                    <Search
                        size={17}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search students by name or email..."
                        aria-label="Search students"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                </div>

                <div className="w-full sm:w-64">
                    <label htmlFor="assignment-filter" className="sr-only">
                        Filter by assignment
                    </label>
                    <select
                        id="assignment-filter"
                        value={selectedAssignmentId}
                        onChange={(e) => setSelectedAssignmentId(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-700 outline-none transition-all focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    >
                        <option value="all">All My Assignments</option>
                        {myAssignments.map((assignment) => (
                            <option key={assignment.id} value={assignment.id}>
                                {assignment.title}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Student Cards */}
            {myAssignments.length === 0 ? (
                <EmptyState
                    icon={Users}
                    title="No assignments to track"
                    description="Create assignments first to view student submission progress."
                />
            ) : studentSummaries.length === 0 ? (
                <EmptyState
                    icon={Search}
                    title="No matching students"
                    description="No students match your current search or assignment filter."
                    action={
                        <Button
                            variant="outline"
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedAssignmentId("all");
                            }}
                        >
                            Reset Filters
                        </Button>
                    }
                />
            ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {studentSummaries.map(
                        ({
                            student,
                            assignedCount,
                            submitted,
                            pending,
                            overdue,
                            completion
                        }) => (
                            <article
                                key={student.id}
                                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-slate-300 hover:shadow-sm"
                            >
                                <div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
                                            {getInitials(student.name)}
                                        </div>

                                        <div className="min-w-0">
                                            <h2 className="truncate text-base font-bold text-slate-900">
                                                {student.name}
                                            </h2>
                                            <p className="flex items-center gap-1 truncate text-xs text-slate-500">
                                                <Mail size={12} className="shrink-0" />
                                                {student.email}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 grid grid-cols-4 gap-2 rounded-xl bg-slate-50 p-3 text-center">
                                        <div>
                                            <p className="text-[11px] text-slate-500">Assigned</p>
                                            <p className="mt-0.5 text-sm font-bold text-slate-900">
                                                {assignedCount}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] text-slate-500">Submitted</p>
                                            <p className="mt-0.5 text-sm font-bold text-green-600">
                                                {submitted}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] text-slate-500">Pending</p>
                                            <p className="mt-0.5 text-sm font-bold text-amber-600">
                                                {pending}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] text-slate-500">Overdue</p>
                                            <p className="mt-0.5 text-sm font-bold text-red-600">
                                                {overdue}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <ProgressBar
                                            value={completion}
                                            label="Completion rate"
                                            color="auto"
                                        />
                                    </div>
                                </div>

                                <div className="mt-4 border-t border-slate-100 pt-3">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        fullWidth
                                        onClick={() => setSelectedStudent(student)}
                                    >
                                        <Eye size={14} />
                                        View Submission Details
                                    </Button>
                                </div>
                            </article>
                        )
                    )}
                </div>
            )}

            {/* Student Details Modal */}
            <Modal
                isOpen={Boolean(activeStudentSummary)}
                onClose={() => setSelectedStudent(null)}
                title={
                    activeStudentSummary
                        ? activeStudentSummary.student.name
                        : "Student Details"
                }
                subtitle={activeStudentSummary?.student.email}
                size="lg"
            >
                {activeStudentSummary && (
                    <div className="space-y-4">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                            <ProgressBar
                                value={activeStudentSummary.completion}
                                label={`${activeStudentSummary.submitted} of ${activeStudentSummary.assignedCount} assignments submitted`}
                                color="auto"
                            />
                        </div>

                        {activeStudentSummary.details.length === 0 ? (
                            <EmptyState
                                icon={Users}
                                title="No assignments allocated"
                                description="This student has not been assigned any of the selected assignments."
                            />
                        ) : (
                            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                                {activeStudentSummary.details.map(
                                    ({ assignment, status, submittedAt }) => (
                                        <div
                                            key={assignment.id}
                                            className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
                                        >
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">
                                                    {assignment.title}
                                                </p>
                                                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
                                                    <Calendar size={12} />
                                                    Due {formatDate(assignment.dueDate)}
                                                </p>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-3">
                                                {submittedAt && (
                                                    <span className="text-xs text-slate-500">
                                                        Submitted {formatDateTime(submittedAt)}
                                                    </span>
                                                )}
                                                <StatusBadge status={status} />
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </DashboardLayout>
    );
};

export default AdminStudents;
