import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import StudentStats from "../components/student/StudentStats";
import AssignmentCard from "../components/student/AssignmentCard";
import SubmissionConfirmModal from "../components/student/SubmissionConfirmModal";
import ProgressBar from "../components/common/ProgressBar";
import EmptyState from "../components/common/EmptyState";
import { calculatePercentage } from "../utils/helpers";

const StudentDashboard = () => {
    const { user } = useAuth();
    const { myAssignments, getSubmissionRecord } = useAssignments();
    const [confirmingAssignment, setConfirmingAssignment] = useState(null);

    const submittedCount = myAssignments.filter((assignment) =>
        Boolean(getSubmissionRecord(assignment.id))
    ).length;

    const progressPercent = calculatePercentage(
        submittedCount,
        myAssignments.length
    );

    // Show pending/overdue assignments first, sorted by nearest due date
    const prioritizedAssignments = [...myAssignments]
        .sort((a, b) => {
            const aSubmitted = Boolean(getSubmissionRecord(a.id));
            const bSubmitted = Boolean(getSubmissionRecord(b.id));
            if (aSubmitted !== bSubmitted) return aSubmitted ? 1 : -1;
            return new Date(a.dueDate) - new Date(b.dueDate);
        })
        .slice(0, 4);

    return (
        <DashboardLayout title="Dashboard">
            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Welcome, {user.name}!
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                    Stay organized, upload your work via Google Drive, and track your academic progress.
                </p>
            </div>

            {/* Stats */}
            <StudentStats />

            {/* Overall Progress */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">
                            Academic Completion Progress
                        </h2>
                        <p className="text-xs text-slate-500">
                            {submittedCount} of {myAssignments.length} assigned{" "}
                            {myAssignments.length === 1 ? "task" : "tasks"} completed
                        </p>
                    </div>

                    <Link
                        to="/student/progress"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                        View detailed progress
                        <ArrowRight size={14} />
                    </Link>
                </div>

                <div className="mt-4">
                    <ProgressBar value={progressPercent} color="auto" />
                </div>
            </section>

            {/* Priority Assignments */}
            <section className="mt-8">
                <div className="mb-4 flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            Your Assignments
                        </h2>
                        <p className="text-xs text-slate-500">
                            Pending and upcoming deadlines appear first
                        </p>
                    </div>

                    {myAssignments.length > 0 && (
                        <Link
                            to="/student/assignments"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                        >
                            View all
                            <ArrowRight size={16} />
                        </Link>
                    )}
                </div>

                {prioritizedAssignments.length === 0 ? (
                    <EmptyState
                        icon={ClipboardList}
                        title="No assignments assigned yet"
                        description="When your professors assign coursework to you, it will appear right here."
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {prioritizedAssignments.map((assignment) => (
                            <AssignmentCard
                                key={assignment.id}
                                assignment={assignment}
                                submissionRecord={getSubmissionRecord(assignment.id)}
                                onRequestSubmit={setConfirmingAssignment}
                            />
                        ))}
                    </div>
                )}
            </section>

            <SubmissionConfirmModal
                assignment={confirmingAssignment}
                onClose={() => setConfirmingAssignment(null)}
            />
        </DashboardLayout>
    );
};

export default StudentDashboard;
