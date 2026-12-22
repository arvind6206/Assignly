import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    BookOpen,
    ClipboardList,
    Plus,
    Search,
    Users
} from "lucide-react";

import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import AssignmentCard from "../components/admin/AssignmentCard";
import AssignmentModals from "../components/admin/AssignmentModals";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { isOverdue } from "../utils/helpers";

const AdminCourseAssignments = () => {
    const { courseId } = useParams();
    const {
        getCourseById,
        getCourseAssignments,
        getCourseGroups,
        getAssignmentProgressStats
    } = useAssignments();

    const course = getCourseById(courseId);
    const courseAssignments = course ? getCourseAssignments(course.id) : [];
    const courseGroups = course ? getCourseGroups(course.id) : [];

    const [searchQuery, setSearchQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [sortBy, setSortBy] = useState("deadline_asc");

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingAssignment, setEditingAssignment] = useState(null);
    const [deletingAssignment, setDeletingAssignment] = useState(null);
    const [trackingAssignment, setTrackingAssignment] = useState(null);

    if (!course) {
        return (
            <DashboardLayout title="Course Not Found">
                <EmptyState
                    icon={BookOpen}
                    title="Course not found"
                    description="This course does not exist or is not assigned to your professor account."
                    action={
                        <Link to="/admin">
                            <Button>
                                <ArrowLeft size={16} />
                                Back to My Courses
                            </Button>
                        </Link>
                    }
                />
            </DashboardLayout>
        );
    }

    const filteredAssignments = [...courseAssignments]
        .filter((assignment) => {
            const query = searchQuery.trim().toLowerCase();
            if (
                query &&
                !assignment.title.toLowerCase().includes(query) &&
                !assignment.description.toLowerCase().includes(query)
            ) {
                return false;
            }

            if (typeFilter !== "all" && assignment.submissionType !== typeFilter) {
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
        .sort((a, b) => {
            if (sortBy === "deadline_asc") {
                return new Date(a.deadline) - new Date(b.deadline);
            }
            if (sortBy === "deadline_desc") {
                return new Date(b.deadline) - new Date(a.deadline);
            }
            return new Date(b.createdAt) - new Date(a.createdAt);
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
        <DashboardLayout title={`${course.code} — Assignments`}>
            {/* Breadcrumb */}
            <div className="mb-4">
                <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600"
                >
                    <ArrowLeft size={16} />
                    Back to My Courses
                </Link>
            </div>

            {/* Course Banner */}
            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                                {course.code}
                            </span>
                            <span className="text-xs font-medium text-slate-500">
                                {course.semester}
                            </span>
                        </div>

                        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                            {course.title}
                        </h1>

                        <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                            {course.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                            <span className="inline-flex items-center gap-1.5">
                                <Users size={14} className="text-indigo-600" />
                                {course.enrolledStudents.length} Enrolled Students
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Users size={14} className="text-violet-600" />
                                {courseGroups.length} Formed Groups
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <ClipboardList size={14} className="text-slate-500" />
                                {courseAssignments.length} Assignments
                            </span>
                        </div>
                    </div>

                    <Button onClick={openCreateModal} className="shrink-0">
                        <Plus size={18} />
                        Create Assignment
                    </Button>
                </div>
            </section>

            {/* Search, Filter & Sort Bar */}
            {courseAssignments.length > 0 && (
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
                        {[
                            { key: "all", label: "All Types" },
                            { key: "individual", label: "Individual" },
                            { key: "group", label: "Group" }
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setTypeFilter(tab.key)}
                                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                                    typeFilter === tab.key
                                        ? "bg-indigo-600 text-white"
                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}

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

                        <select
                            aria-label="Sort assignments"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-600"
                        >
                            <option value="deadline_asc">Earliest Deadline</option>
                            <option value="deadline_desc">Latest Deadline</option>
                            <option value="newest">Recently Created</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Assignment Cards */}
            {courseAssignments.length === 0 ? (
                <EmptyState
                    icon={ClipboardList}
                    title={`No assignments in ${course.code} yet`}
                    description="Create an Individual or Group assignment with a OneDrive submission link and deadline."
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
                    description="Try clearing your search or filter selections."
                    action={
                        <Button
                            variant="outline"
                            onClick={() => {
                                setSearchQuery("");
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
                            progressStats={getAssignmentProgressStats(assignment)}
                            onEdit={openEditModal}
                            onDelete={setDeletingAssignment}
                            onViewSubmissions={setTrackingAssignment}
                        />
                    ))}
                </div>
            )}

            <AssignmentModals
                courseId={course.id}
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

export default AdminCourseAssignments;
