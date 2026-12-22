import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Plus } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import AdminStats from "../components/admin/AdminStats";
import CourseFormModal from "../components/admin/CourseFormModal";
import CourseCard from "../components/common/CourseCard";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { calculatePercentage } from "../utils/helpers";

const AdminDashboard = () => {
    const { user } = useAuth();
    const {
        courses,
        getCourseAssignments,
        getAssignmentProgressStats
    } = useAssignments();
    const navigate = useNavigate();

    const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);

    return (
        <DashboardLayout title="Dashboard">
            {/* Welcome Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Welcome, {user.name}!
                    </h1>
                    <p className="mt-1.5 text-sm text-slate-500">
                        Select a course card to manage assignments and inspect student or group submissions.
                    </p>
                </div>

                <Button onClick={() => setIsCourseModalOpen(true)}>
                    <Plus size={18} />
                    Create Course
                </Button>
            </div>

            {/* KPI Stats */}
            <AdminStats />

            {/* Courses Taught */}
            <section className="mt-8">
                <div className="mb-4 flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            Courses You Teach
                        </h2>
                        <p className="text-xs text-slate-500">
                            Click any course to open its Assignments and tracking page
                        </p>
                    </div>
                </div>

                {courses.length === 0 ? (
                    <EmptyState
                        icon={BookOpen}
                        title="No courses created yet"
                        description="Create your first course to start publishing Individual or Group assignments."
                        action={
                            <Button onClick={() => setIsCourseModalOpen(true)}>
                                <Plus size={18} />
                                Create First Course
                            </Button>
                        }
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {courses.map((course) => {
                            const courseAssignments = getCourseAssignments(course.id);

                            let submitted = 0;
                            let expected = 0;
                            courseAssignments.forEach((assignment) => {
                                const stats = getAssignmentProgressStats(assignment);
                                submitted += stats.submittedCount;
                                expected += stats.totalCount;
                            });

                            const progress = calculatePercentage(submitted, expected);

                            return (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                    assignmentCount={courseAssignments.length}
                                    secondaryMetricLabel="students"
                                    secondaryMetricValue={course.enrolledStudents.length}
                                    progress={progress}
                                    progressLabel="Course completion"
                                    onClick={() => navigate(`/admin/courses/${course.id}`)}
                                />
                            );
                        })}
                    </div>
                )}
            </section>

            <CourseFormModal
                isOpen={isCourseModalOpen}
                onClose={() => setIsCourseModalOpen(false)}
            />
        </DashboardLayout>
    );
};

export default AdminDashboard;
