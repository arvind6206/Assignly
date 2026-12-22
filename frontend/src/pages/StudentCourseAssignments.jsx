import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    BookOpen,
    ClipboardList,
    Crown,
    Search,
    Users
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import AssignmentCard from "../components/student/AssignmentCard";
import SubmissionConfirmModal from "../components/student/SubmissionConfirmModal";
import GroupModal from "../components/student/GroupModal";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { isOverdue } from "../utils/helpers";

const StudentCourseAssignments = () => {
    const { courseId } = useParams();
    const { user, users } = useAuth();
    const {
        getCourseById,
        getCourseAssignments,
        getSubmissionRecord,
        getUserGroupForCourse
    } = useAssignments();

    const usersById = Object.fromEntries(users.map((u) => [u.id, u]));
    const course = getCourseById(courseId);
    const courseAssignments = course ? getCourseAssignments(course.id) : [];
    const myGroup = course ? getUserGroupForCourse(course.id, user?.id) : null;

    const [searchQuery, setSearchQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");

    const [confirmState, setConfirmState] = useState({
        assignment: null,
        group: null
    });
    const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);

    if (!course) {
        return (
            <DashboardLayout title="Course Not Found">
                <EmptyState
                    icon={BookOpen}
                    title="Course not found"
                    description="You are not enrolled in this course or it does not exist."
                    action={
                        <Link to="/student">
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

    const professor = usersById[course.professorId];
    const groupLeader = myGroup ? usersById[myGroup.leaderId] : null;
    const groupMembers = myGroup
        ? myGroup.memberIds.map((id) => usersById[id]).filter(Boolean)
        : [];

    const enriched = [...courseAssignments]
        .map((assignment) => {
            const submission = getSubmissionRecord(assignment.id);
            const isSubmitted = Boolean(submission);
            const overdue = !isSubmitted && isOverdue(assignment.deadline);
            const status = isSubmitted
                ? "submitted"
                : overdue
                  ? "overdue"
                  : "pending";

            return { assignment, submission, status };
        })
        .sort(
            (a, b) =>
                new Date(a.assignment.deadline) - new Date(b.assignment.deadline)
        );

    const filtered = enriched.filter(({ assignment, status }) => {
        if (typeFilter !== "all" && assignment.submissionType !== typeFilter) {
            return false;
        }
        if (statusFilter !== "all" && status !== statusFilter) {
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

        return true;
    });

    return (
        <DashboardLayout title={`${course.code} — Assignments`}>
            {/* Breadcrumb */}
            <div className="mb-4">
                <Link
                    to="/student"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600"
                >
                    <ArrowLeft size={16} />
                    Back to My Courses
                </Link>
            </div>

            {/* Course & Group Banner */}
            <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                            {course.code}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                            {course.semester} • Instructor: {professor?.name || "Professor"}
                        </span>
                    </div>

                    <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900">
                        {course.title}
                    </h1>

                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {course.description}
                    </p>
                </div>

                {/* Course Group Card */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
                    <div>
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                                <Users size={14} className="text-indigo-600" />
                                Course Group
                            </span>

                            {myGroup && (
                                <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-[11px] font-semibold text-green-700">
                                    Active
                                </span>
                            )}
                        </div>

                        {myGroup ? (
                            <div className="mt-3">
                                <h2 className="text-base font-bold text-slate-900">
                                    {myGroup.name}
                                </h2>
                                <p className="mt-1 flex items-center gap-1 text-xs text-slate-600">
                                    <Crown size={13} className="text-amber-500" />
                                    Leader:{" "}
                                    <span className="font-semibold text-slate-800">
                                        {groupLeader?.name || "Unknown"}
                                    </span>
                                </p>
                                <p className="mt-1.5 text-xs text-slate-500">
                                    Members: {groupMembers.map((m) => m.name).join(", ")}
                                </p>
                            </div>
                        ) : (
                            <p className="mt-3 text-xs leading-relaxed text-slate-500">
                                You are not in a group for {course.code} yet. Create a group
                                to become its leader or join an existing team.
                            </p>
                        )}
                    </div>

                    <Button
                        variant={myGroup ? "outline" : "primary"}
                        size="sm"
                        fullWidth
                        onClick={() => setIsGroupModalOpen(true)}
                        className="mt-4"
                    >
                        <Users size={15} />
                        {myGroup ? "Manage Group" : "Create or Join Group"}
                    </Button>
                </div>
            </section>

            {/* Search and Filter Bar */}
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
                            placeholder="Search course assignments..."
                            aria-label="Search course assignments"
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
                            <option value="pending">Pending</option>
                            <option value="overdue">Overdue</option>
                            <option value="submitted">Submitted</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Assignments Grid */}
            {courseAssignments.length === 0 ? (
                <EmptyState
                    icon={ClipboardList}
                    title="No assignments published yet"
                    description={`Your instructor has not posted assignments in ${course.code} yet.`}
                />
            ) : filtered.length === 0 ? (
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
                    {filtered.map(({ assignment, submission }) => (
                        <AssignmentCard
                            key={assignment.id}
                            assignment={assignment}
                            professorName={professor?.name}
                            group={
                                assignment.submissionType === "group" ? myGroup : null
                            }
                            submissionRecord={submission}
                            onRequestSubmit={(item, grp) =>
                                setConfirmState({ assignment: item, group: grp })
                            }
                            onOpenGroupModal={() => setIsGroupModalOpen(true)}
                        />
                    ))}
                </div>
            )}

            <SubmissionConfirmModal
                assignment={confirmState.assignment}
                group={confirmState.group}
                onClose={() => setConfirmState({ assignment: null, group: null })}
            />

            <GroupModal
                isOpen={isGroupModalOpen}
                onClose={() => setIsGroupModalOpen(false)}
                course={course}
            />
        </DashboardLayout>
    );
};

export default StudentCourseAssignments;
