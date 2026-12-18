import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, Plus } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import AdminStats from "../components/admin/AdminStats";
import AssignmentCard from "../components/admin/AssignmentCard";
import AssignmentModals from "../components/admin/AssignmentModals";
import Button from "../components/common/Button";
import ProgressBar from "../components/common/ProgressBar";
import EmptyState from "../components/common/EmptyState";
import { calculatePercentage } from "../utils/helpers";

const AdminDashboard = () => {
    const { user } = useAuth();
    const { myAssignments, getAssignmentSubmissions } = useAssignments();

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingAssignment, setEditingAssignment] = useState(null);
    const [deletingAssignment, setDeletingAssignment] = useState(null);
    const [trackingAssignment, setTrackingAssignment] = useState(null);

    const recentAssignments = [...myAssignments]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 4);

    let totalExpected = 0;
    let totalCompleted = 0;

    myAssignments.forEach((assignment) => {
        totalExpected += assignment.assignedTo?.length || 0;
        totalCompleted += getAssignmentSubmissions(assignment.id).length;
    });

    const overallCompletion = calculatePercentage(totalCompleted, totalExpected);

    const openCreateModal = () => {
        setEditingAssignment(null);
        setIsFormOpen(true);
    };

    const openEditModal = (assignment) => {
        setEditingAssignment(assignment);
        setIsFormOpen(true);
    };

    return (
        <DashboardLayout title="Dashboard">
            {/* Welcome Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Welcome, {user.name}!
                    </h1>
                    <p className="mt-1.5 text-sm text-slate-500">
                        Manage your assignments, allocate students, and track submission rates.
                    </p>
                </div>

                <Button onClick={openCreateModal}>
                    <Plus size={18} />
                    Create Assignment
                </Button>
            </div>

            {/* Statistics */}
            <AdminStats />

            {/* Overall Class Completion */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">
                            Overall Submission Progress
                        </h2>
                        <p className="text-xs text-slate-500">
                            Across all {myAssignments.length}{" "}
                            {myAssignments.length === 1 ? "assignment" : "assignments"} created by you
                        </p>
                    </div>

                    <span className="text-sm font-bold text-indigo-600">
                        {totalCompleted} / {totalExpected} submitted
                    </span>
                </div>

                <div className="mt-4">
                    <ProgressBar value={overallCompletion} color="auto" />
                </div>
            </section>

            {/* Recent Assignments */}
            <section className="mt-8">
                <div className="mb-4 flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            Recent Assignments
                        </h2>
                        <p className="text-xs text-slate-500">
                            Latest assignments you have created
                        </p>
                    </div>

                    {myAssignments.length > 0 && (
                        <Link
                            to="/admin/assignments"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                        >
                            View all
                            <ArrowRight size={16} />
                        </Link>
                    )}
                </div>

                {recentAssignments.length === 0 ? (
                    <EmptyState
                        icon={ClipboardList}
                        title="No assignments created yet"
                        description="Create your first assignment and assign it to students to start tracking submissions."
                        action={
                            <Button onClick={openCreateModal}>
                                <Plus size={18} />
                                Create First Assignment
                            </Button>
                        }
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {recentAssignments.map((assignment) => (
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
            </section>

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

export default AdminDashboard;
