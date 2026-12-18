import { useState } from "react";
import { ClipboardList, Search } from "lucide-react";

import users from "../data/user.json";
import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import AssignmentCard from "../components/student/AssignmentCard";
import SubmissionConfirmModal from "../components/student/SubmissionConfirmModal";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { isOverdue } from "../utils/helpers";

const professorsById = Object.fromEntries(
    users.filter((u) => u.role === "admin").map((u) => [u.id, u.name])
);

const StudentAssignments = () => {
    const { myAssignments, getSubmissionRecord } = useAssignments();

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [confirmingAssignment, setConfirmingAssignment] = useState(null);

    const enriched = myAssignments
        .map((assignment) => {
            const submission = getSubmissionRecord(assignment.id);
            const isSubmitted = Boolean(submission);
            const overdue = !isSubmitted && isOverdue(assignment.dueDate);
            const status = isSubmitted
                ? "submitted"
                : overdue
                  ? "overdue"
                  : "pending";

            return {
                assignment,
                submission,
                status,
                professorName: professorsById[assignment.createdBy] || "Professor"
            };
        })
        .sort((a, b) => new Date(a.assignment.dueDate) - new Date(b.assignment.dueDate));

    const counts = {
        all: enriched.length,
        pending: enriched.filter((item) => item.status === "pending").length,
        overdue: enriched.filter((item) => item.status === "overdue").length,
        submitted: enriched.filter((item) => item.status === "submitted").length
    };

    const filtered = enriched.filter(({ assignment, status, professorName }) => {
        if (statusFilter !== "all" && status !== statusFilter) return false;

        const query = searchQuery.trim().toLowerCase();
        if (!query) return true;

        return (
            assignment.title.toLowerCase().includes(query) ||
            assignment.description.toLowerCase().includes(query) ||
            professorName.toLowerCase().includes(query)
        );
    });

    return (
        <DashboardLayout title="My Assignments">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    My Assignments
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Open the Google Drive link to upload your file, then confirm your submission here.
                </p>
            </div>

            {/* Search and Filter Bar */}
            {myAssignments.length > 0 && (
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
                            placeholder="Search by title or professor..."
                            aria-label="Search assignments"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {[
                            { key: "all", label: `All (${counts.all})` },
                            { key: "pending", label: `Pending (${counts.pending})` },
                            { key: "overdue", label: `Overdue (${counts.overdue})` },
                            { key: "submitted", label: `Submitted (${counts.submitted})` }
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
            )}

            {/* Assignment Grid */}
            {myAssignments.length === 0 ? (
                <EmptyState
                    icon={ClipboardList}
                    title="No assignments assigned"
                    description="You do not have any assignments allocated to your account yet."
                />
            ) : filtered.length === 0 ? (
                <EmptyState
                    icon={Search}
                    title="No matching assignments"
                    description="No assignments match your current search or status filter."
                    action={
                        <Button
                            variant="outline"
                            onClick={() => {
                                setSearchQuery("");
                                setStatusFilter("all");
                            }}
                        >
                            Reset Filters
                        </Button>
                    }
                />
            ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {filtered.map(({ assignment, submission }) => (
                        <AssignmentCard
                            key={assignment.id}
                            assignment={assignment}
                            submissionRecord={submission}
                            onRequestSubmit={setConfirmingAssignment}
                        />
                    ))}
                </div>
            )}

            <SubmissionConfirmModal
                assignment={confirmingAssignment}
                onClose={() => setConfirmingAssignment(null)}
            />
        </DashboardLayout>
    );
};

export default StudentAssignments;
