import { BookOpen, PlusCircle } from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { useAssignments } from "../../context/AssignmentContext";
import Modal from "../common/Modal";
import Button from "../common/Button";
import EmptyState from "../common/EmptyState";

const EnrollCourseModal = ({ isOpen, onClose }) => {
    const { user, users } = useAuth();
    const { allCourses, enrollInCourse } = useAssignments();

    const usersById = Object.fromEntries(users.map((u) => [u.id, u]));

    const availableCourses = allCourses.filter(
        (course) => !course.enrolledStudents.includes(user?.id)
    );

    const handleEnroll = (course) => {
        const result = enrollInCourse(course.id);
        if (result.success) {
            toast.success(`Enrolled in ${course.code} — ${course.title}!`);
        } else {
            toast.error(result.error);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Enroll in Semester Courses"
            subtitle="Join available Fall 2026 courses to view assignments and groups."
            size="lg"
        >
            {availableCourses.length === 0 ? (
                <EmptyState
                    icon={BookOpen}
                    title="You are enrolled in all available courses"
                    description="Check your dashboard to view assignments and form study groups."
                />
            ) : (
                <div className="space-y-3">
                    {availableCourses.map((course) => {
                        const professor = usersById[course.professorId];

                        return (
                            <div
                                key={course.id}
                                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                                            {course.code}
                                        </span>
                                        <span className="text-xs text-slate-500">
                                            {course.semester} • {professor?.name || "Professor"}
                                        </span>
                                    </div>
                                    <h3 className="mt-1.5 text-sm font-bold text-slate-900">
                                        {course.title}
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {course.description}
                                    </p>
                                </div>

                                <Button
                                    size="sm"
                                    onClick={() => handleEnroll(course)}
                                    className="shrink-0"
                                >
                                    <PlusCircle size={15} />
                                    Enroll
                                </Button>
                            </div>
                        );
                    })}
                </div>
            )}
        </Modal>
    );
};

export default EnrollCourseModal;
