import { useState } from "react";
import { ClipboardList, Plus, Search } from "lucide-react";

import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import AssignmentCard from "../components/admin/AssignmentCard";
import AssignmentModals from "../components/admin/AssignmentModals";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { isOverdue } from "../utils/helpers";

const AdminAssignments = () => {
    const { myAssignments, getAssignmentSubmissions } = useAssignments();

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingAssignment, setEditingAssignment] = useState(null);
    const [deletingAssignment, setDeletingAssignment] = useState(null);
    const [trackingAssignment, setTrackingAssignment] = useState(null);

    const sortedAssignments = [...myAssignments].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    const filteredAssignments = sortedAssignments.filter((assignment) => {
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
            !query ||
            assignment.title.toLowerCase().includes(query) ||
            assignment.description.toLowerCase().includes(query);

        if (!matchesSearch) return false;

        const assignedCount = assignment.assignedTo?.length || 0;
        const submittedCount = getAssignmentSubmissions(assignment.id).length;
        const isCompleted = assignedCount > 0 && submittedCount === assignedCount;
        const pastDue = isOverdue(assignment.dueDate) && submittedCount < assignedCount;

        if (statusFilter === "completed") return isCompleted;
        if (statusFilter === "past_due") return pastDue;
        if (statusFilter === "active") return !isCompleted && !pastDue;

        return true;
    });

    const openCreateModal = () => {
        setEditingAssignment(null);
        setIsFormOpen(true);
    };

    const openEditModal = (assignment) => {
        setEditingAssignment(assignment);
        setIsFormOpen(true);
    };

    return (
        <DashboardLayout title="Assignments">
            {/* Header */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Manage Assignments
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Create, edit, delete, and review submissions for your assignments.
                    </p>
                </div>

                <Button onClick={openCreateModal}>
                    <Plus size={18} />
                    Create Assignment
                </Button>
            </div>

            {/* Search and Filters */}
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
                            placeholder="Search assignments..."
                            aria-label="Search assignments"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {[
                            { key: "all", label: "All" },
                            { key: "active", label: "Active" },
                            { key: "completed", label: "Completed" },
                            { key: "past_due", label: "Past Due" }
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
                    title="No assignments yet"
                    description="Get started by creating an assignment and allocating it to students."
                    action={
                        <Button onClick={openCreateModal}>
                            <Plus size={18} />
                            Create Assignment
                        </Button>
                    }
                />
            ) : filteredAssignments.length === 0 ? (
                <EmptyState
                    icon={Search}
                    title="No matching assignments"
                    description="Try adjusting your search query or filter selection."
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
                    {filteredAssignments.map((assignment) => (
                        <AssignmentCard
                            key={assignment.id}
                            assignment={assignment}
                            submittedCount={getAssignmentSubmissions(assignment.id).length}
                            onEdit={openEditModal}
                            onDelete={setDeletingAssignment}
                            onViewSubmissions={setTrackingAssignment}
                        />
                    ))}
                </div>
            )}

            <AssignmentModals
                isFormOpen={isFormOpen}
                editingAssignment={editingAssignment}
                deletingAssignment={deletingAssignment}
                trackingAssignment={trackingAssignment}
                onCloseForm={() => {
                    setIsFormOpen(false);
                    setEditingAssignment(null);
                }}
                onCloseDelete={() => setDeletingAssignment(null)}
                onCloseTracker={() => setTrackingAssignment(null)}
            />
        </DashboardLayout>
    );
};

export default AdminAssignments;
