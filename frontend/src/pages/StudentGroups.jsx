import { useState } from "react";
import { BookOpen, Crown, Plus, UserPlus, Users } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import GroupModal from "../components/student/GroupModal";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { getInitials } from "../utils/helpers";

const StudentGroups = () => {
    const { user, users } = useAuth();
    const {
        courses,
        getCourseGroups,
        getUserGroupForCourse
    } = useAssignments();

    const [selectedCourse, setSelectedCourse] = useState(null);
    const usersById = Object.fromEntries(users.map((u) => [u.id, u]));

    return (
        <DashboardLayout title="Course Groups">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    My Course Groups
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Create a group as leader or join an existing group for collaborative assignments.
                </p>
            </div>

            {courses.length === 0 ? (
                <EmptyState
                    icon={BookOpen}
                    title="No enrolled courses"
                    description="Enroll in a course from your Dashboard to create or join groups."
                />
            ) : (
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {courses.map((course) => {
                        const myGroup = getUserGroupForCourse(course.id, user?.id);
                        const courseGroups = getCourseGroups(course.id);
                        const leader = myGroup ? usersById[myGroup.leaderId] : null;
                        const members = myGroup
                            ? myGroup.memberIds.map((id) => usersById[id]).filter(Boolean)
                            : [];

                        return (
                            <article
                                key={course.id}
                                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
                            >
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                                            {course.code}
                                        </span>

                                        <span className="text-xs text-slate-500">
                                            {courseGroups.length}{" "}
                                            {courseGroups.length === 1 ? "group" : "groups"} in
                                            course
                                        </span>
                                    </div>

                                    <h2 className="mt-3 text-lg font-bold text-slate-900">
                                        {course.title}
                                    </h2>

                                    {myGroup ? (
                                        <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/40 p-4">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <h3 className="text-sm font-bold text-slate-900">
                                                    {myGroup.name}
                                                </h3>
                                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                                                    <Crown size={12} />
                                                    Leader: {leader?.name || "Unknown"}
                                                </span>
                                            </div>

                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {members.map((member) => (
                                                    <span
                                                        key={member.id}
                                                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
                                                    >
                                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-600">
                                                            {getInitials(member.name)}
                                                        </span>
                                                        {member.name}
                                                        {member.id === myGroup.leaderId &&
                                                            " (Leader)"}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-xs text-slate-600">
                                            You are not part of any group in {course.code}.
                                            Create a new group (and become leader) or join one of
                                            the {courseGroups.length} existing{" "}
                                            {courseGroups.length === 1 ? "group" : "groups"}.
                                        </div>
                                    )}
                                </div>

                                <div className="mt-5 border-t border-slate-100 pt-4">
                                    <Button
                                        variant={myGroup ? "outline" : "primary"}
                                        fullWidth
                                        onClick={() => setSelectedCourse(course)}
                                    >
                                        {myGroup ? (
                                            <>
                                                <Users size={16} />
                                                Manage Group
                                            </>
                                        ) : courseGroups.length > 0 ? (
                                            <>
                                                <UserPlus size={16} />
                                                Create or Join Group
                                            </>
                                        ) : (
                                            <>
                                                <Plus size={16} />
                                                Create Group
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            <GroupModal
                isOpen={Boolean(selectedCourse)}
                onClose={() => setSelectedCourse(null)}
                course={selectedCourse}
            />
        </DashboardLayout>
    );
};

export default StudentGroups;
