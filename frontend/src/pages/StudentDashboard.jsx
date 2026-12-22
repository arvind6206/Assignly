import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, PlusCircle } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import StudentStats from "../components/student/StudentStats";
import EnrollCourseModal from "../components/student/EnrollCourseModal";
import CourseCard from "../components/common/CourseCard";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { calculatePercentage } from "../utils/helpers";

const StudentDashboard = () => {
    const { user, users } = useAuth();
    const {
        courses,
        allCourses,
        getCourseAssignments,
        getSubmissionRecord,
        getUserGroupForCourse
    } = useAssignments();
    const navigate = useNavigate();

    const [isEnrollOpen, setIsEnrollOpen] = useState(false);

    const usersById = Object.fromEntries(users.map((u) => [u.id, u]));
    const hasUnenrolledCourses = allCourses.some(
        (course) => !course.enrolledStudents.includes(user?.id)
    );

    return (
        <DashboardLayout title="Dashboard">
            {/* Welcome Section */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Welcome, {user.name}!
                    </h1>
                    <p className="mt-1.5 text-sm text-slate-500">
                        Select a course card to open its assignments, manage your group, and acknowledge submissions.
                    </p>
                </div>

                {hasUnenrolledCourses && (
                    <Button variant="outline" onClick={() => setIsEnrollOpen(true)}>
                        <PlusCircle size={17} />
                        Enroll in Courses
                    </Button>
                )}
            </div>

            {/* Stats */}
            <StudentStats />

            {/* Enrolled Courses */}
            <section className="mt-8">
                <div className="mb-4">
                    <h2 className="text-lg font-bold text-slate-900">
                        Your Enrolled Courses
                    </h2>
                    <p className="text-xs text-slate-500">
                        Fall 2026 Semester — click any course to view its assignments
                    </p>
                </div>

                {courses.length === 0 ? (
                    <EmptyState
                        icon={BookOpen}
                        title="Not enrolled in any courses yet"
                        description="Enroll in available semester courses to view assignments and join student groups."
                        action={
                            hasUnenrolledCourses && (
                                <Button onClick={() => setIsEnrollOpen(true)}>
                                    <PlusCircle size={17} />
                                    Browse &amp; Enroll in Courses
                                </Button>
                            )
                        }
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {courses.map((course) => {
                            const courseAssignments = getCourseAssignments(course.id);
                            const completedCount = courseAssignments.filter((a) =>
                                Boolean(getSubmissionRecord(a.id))
                            ).length;
                            const progress = calculatePercentage(
                                completedCount,
                                courseAssignments.length
                            );
                            const professor = usersById[course.professorId];
                            const myGroup = getUserGroupForCourse(course.id, user?.id);

                            return (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                    subtitle={`Instructor: ${professor?.name || "Professor"}`}
                                    assignmentCount={courseAssignments.length}
                                    secondaryMetricLabel={myGroup ? `(${myGroup.name})` : "group"}
                                    secondaryMetricValue={myGroup ? "In" : "No"}
                                    progress={progress}
                                    progressLabel={`${completedCount} of ${courseAssignments.length} acknowledged`}
                                    onClick={() => navigate(`/student/courses/${course.id}`)}
                                />
                            );
                        })}
                    </div>
                )}
            </section>

            <EnrollCourseModal
                isOpen={isEnrollOpen}
                onClose={() => setIsEnrollOpen(false)}
            />
        </DashboardLayout>
    );
};

export default StudentDashboard;
