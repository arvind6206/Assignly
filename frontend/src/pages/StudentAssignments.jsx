import { useState } from "react";
import { ClipboardList, Search } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import AssignmentCard from "../components/student/AssignmentCard";
import SubmissionConfirmModal from "../components/student/SubmissionConfirmModal";
import GroupModal from "../components/student/GroupModal";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { isOverdue } from "../utils/helpers";

const StudentAssignments = () => {
    const { user, users } = useAuth();
    const {
        courses,
        myAssignments,
        getCourseById,
        getSubmissionRecord,
        getUserGroupForCourse
    } = useAssignments();

    const usersById = Object.fromEntries(users.map((u) => [u.id, u]));
    const coursesById = Object.fromEntries(courses.map((c) => [c.id, c]));

    const [searchQuery, setSearchQuery] = useState("");
    const [courseFilter, setCourseFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");

    const [confirmState, setConfirmState] = useState({
        assignment: null,
        group: null
    });
    const [groupModalCourseId, setGroupModalCourseId] = useState(null);

    const enriched = myAssignments
        .map((assignment) => {
            const submission = getSubmissionRecord(assignment.id);
            const isSubmitted = Boolean(submission);
            const overdue = !isSubmitted && isOverdue(assignment.deadline);
            const status = isSubmitted
                ? "submitted"
                : overdue
                  ? "overdue"
                  : "pending";

            const course = coursesById[assignment.courseId];
            const professor = usersById[assignment.createdBy];
            const group =
                assignment.submissionType === "group"
                    ? getUserGroupForCourse(assignment.courseId, user?.id)
                    : null;

            return {
                assignment,
                submission,
                status,
                courseCode: course?.code,
                professorName: professor?.name || "Professor",
                group
            };
        })
        .sort(
            (a, b) =>
                new Date(a.assignment.deadline) - new Date(b.assignment.deadline)
        );

    const filtered = enriched.filter(
        ({ assignment, status, professorName, courseCode }) => {
            if (courseFilter !== "all" && assignment.courseId !== courseFilter) {
                return false;
            }
            if (typeFilter !== "all" && assignment.submissionType !== typeFilter) {
                return false;
            }
            if (statusFilter !== "all" && status !== statusFilter) {
                return false;
            }

            const query = searchQuery.trim().toLowerCase();
            if (!query) return true;

            return (
                assignment.title.toLowerCase().includes(query) ||
                assignment.description.toLowerCase().includes(query) ||
                professorName.toLowerCase().includes(query) ||
                (courseCode || "").toLowerCase().includes(query)
            );
        }
    );

    const activeGroupCourse = groupModalCourseId
        ? getCourseById(groupModalCourseId)
        : null;

    return (
        <DashboardLayout title="My Assignments">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    All My Assignments
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Upload your work via OneDrive and acknowledge Individual or Group submissions.
                </p>
            </div>

            {/* Search and Filter Bar */}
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
                            placeholder="Search title, course, or professor..."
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
                            aria-label="Filter by type"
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
                            <option value="pending">Pending</option>
                            <option value="overdue">Overdue</option>
                            <option value="submitted">Submitted</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Assignment Grid */}
            {myAssignments.length === 0 ? (
                <EmptyState
                    icon={ClipboardList}
                    title="No assignments yet"
                    description="Enroll in semester courses on your Dashboard to see assigned work."
                />
            ) : filtered.length === 0 ? (
                <EmptyState
                    icon={Search}
                    title="No matching assignments"
                    description="No assignments match your current search or filter settings."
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
                    {filtered.map(
                        ({
                            assignment,
                            submission,
                            courseCode,
                            professorName,
                            group
                        }) => (
                            <AssignmentCard
                                key={assignment.id}
                                assignment={assignment}
                                courseCode={courseCode}
                                professorName={professorName}
                                group={group}
                                submissionRecord={submission}
                                onRequestSubmit={(item, grp) =>
                                    setConfirmState({ assignment: item, group: grp })
                                }
                                onOpenGroupModal={(cId) =>
                                    setGroupModalCourseId(cId)
                                }
                            />
                        )
                    )}
                </div>
            )}

            <SubmissionConfirmModal
                assignment={confirmState.assignment}
                group={confirmState.group}
                onClose={() => setConfirmState({ assignment: null, group: null })}
            />

            <GroupModal
                isOpen={Boolean(activeGroupCourse)}
                onClose={() => setGroupModalCourseId(null)}
                course={activeGroupCourse}
            />
        </DashboardLayout>
    );
};

export default StudentAssignments;
