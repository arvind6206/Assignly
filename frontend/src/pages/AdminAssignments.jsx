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
    const {
        courses,
        myAssignments,
        getAssignmentProgressStats
    } = useAssignments();

    const coursesById = Object.fromEntries(courses.map((c) => [c.id, c]));

    const [searchQuery, setSearchQuery] = useState("");
    const [courseFilter, setCourseFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingAssignment, setEditingAssignment] = useState(null);
    const [deletingAssignment, setDeletingAssignment] = useState(null);
    const [trackingAssignment, setTrackingAssignment] = useState(null);

    const filteredAssignments = [...myAssignments]
        .filter((assignment) => {
            if (courseFilter !== "all" && assignment.courseId !== courseFilter) {
                return false;
            }

            if (typeFilter !== "all" && assignment.submissionType !== typeFilter) {
                return false;
            }

            const query = searchQuery.trim().toLowerCase();
            if (
                query &&
                !assignment.title.toLowerCase().includes(query) &&
                !assignment.description.toLowerCase().includes(query)
            ) {
                return false;
            }

            const { submittedCount, totalCount } =
                getAssignmentProgressStats(assignment);
            const completed = totalCount > 0 && submittedCount === totalCount;
            const pastDue =
                isOverdue(assignment.deadline) && submittedCount < totalCount;

            if (statusFilter === "completed") return completed;
            if (statusFilter === "past_due") return pastDue;
            if (statusFilter === "active") return !completed && !pastDue;

            return true;
        })
        .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

    const openCreateModal = () => {
        setEditingAssignment(null);
        setIsFormOpen(true);
    };

    const openEditModal = (assignment) => {
        setEditingAssignment(assignment);
        setIsFormOpen(true);
    };

    return (
        <DashboardLayout title="All Assignments">
            {/* Header */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        All Assignments
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage assignments and track submissions across all courses you teach.
                    </p>
                </div>

                {courses.length > 0 && (
                    <Button onClick={openCreateModal}>
                        <Plus size={18} />
                        Create Assignment
                    </Button>
                )}
            </div>

            {/* Filters */}
            {myAssignments.length > 0 && (
                <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="relative w-full lg:max-w-xs">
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

                    <div className="flex flex-wrap items-center gap-2">
                        <select
                            aria-label="Filter by course"
                            value={courseFilter}
                            onChange={(e) => setCourseFilter(e.target.value)}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-600"
                        >
                            <option value="all">All Courses</option>
                            {courses.map((course) => (
                                <option key={course.id} value={course.id}>
                                    {course.code} — {course.title}
                                </option>
                            ))}
                        </select>

                        <select
                            aria-label="Filter by submission type"
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-600"
                        >
                            <option value="all">All Types</option>
                            <option value="individual">Individual</option>
                            <option value="group">Group</option>
                        </select>

                        <select
                            aria-label="Filter by status"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-600"
                        >
                            <option value="all">All Statuses</option>
                            <option value="active">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="past_due">Past Deadline</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Assignment Grid */}
            {myAssignments.length === 0 ? (
                <EmptyState
                    icon={ClipboardList}
                    title="No assignments yet"
                    description={
                        courses.length === 0
                            ? "Create a course on the Dashboard first, then add assignments."
                            : "Create your first assignment to start tracking submissions."
                    }
                    action={
                        courses.length > 0 && (
                            <Button onClick={openCreateModal}>
                                <Plus size={18} />
                                Create Assignment
                            </Button>
                        )
                    }
                />
            ) : filteredAssignments.length === 0 ? (
                <EmptyState
                    icon={Search}
                    title="No matching assignments"
                    description="Try resetting your course, type, or status filters."
                    action={
                        <Button
                            variant="outline"
                            onClick={() => {
                                setSearchQuery("");
                                setCourseFilter("all");
                                setTypeFilter("all");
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
                            courseCode={coursesById[assignment.courseId]?.code}
                            progressStats={getAssignmentProgressStats(assignment)}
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
