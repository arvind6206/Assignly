import { useState } from "react";
import { Crown, Plus, UserPlus, Users } from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { useAssignments } from "../../context/AssignmentContext";
import Modal from "../common/Modal";
import Input from "../common/Input";
import Button from "../common/Button";
import EmptyState from "../common/EmptyState";
import { validateGroupForm } from "../../utils/validators";
import { getInitials } from "../../utils/helpers";

const GroupModal = ({ isOpen, onClose, course }) => {
    const { user, users } = useAuth();
    const {
        getCourseGroups,
        getUserGroupForCourse,
        createGroup,
        joinGroup,
        leaveGroup
    } = useAssignments();

    const [groupName, setGroupName] = useState("");
    const [error, setError] = useState("");

    if (!course) return null;

    const usersById = Object.fromEntries(users.map((u) => [u.id, u]));
    const courseGroups = getCourseGroups(course.id);
    const myGroup = getUserGroupForCourse(course.id, user?.id);

    const handleCreateGroup = (event) => {
        event.preventDefault();
        const validation = validateGroupForm({ name: groupName });
        if (!validation.isValid) {
            setError(validation.errors.name);
            return;
        }

        const result = createGroup(course.id, groupName);
        if (!result.success) {
            setError(result.error);
            toast.error(result.error);
            return;
        }

        toast.success(`Group "${result.group.name}" created! You are the leader.`);
        setGroupName("");
        setError("");
    };

    const handleJoinGroup = (group) => {
        const result = joinGroup(group.id);
        if (!result.success) {
            toast.error(result.error);
            return;
        }

        toast.success(`Joined "${group.name}"!`);
    };

    const handleLeaveGroup = (group) => {
        const result = leaveGroup(group.id);
        if (!result.success) {
            toast.error(result.error);
            return;
        }

        toast.success(`Left "${group.name}".`);
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`${course.code} — Course Groups`}
            subtitle={
                myGroup
                    ? "View your group members and group leader."
                    : "Create a new group (you become leader) or join an existing one."
            }
            size="lg"
        >
            <div className="space-y-6">
                {myGroup ? (
                    <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                                    <Users size={12} />
                                    Your Active Group
                                </span>
                                <h3 className="mt-2 text-lg font-bold text-slate-900">
                                    {myGroup.name}
                                </h3>
                                <p className="mt-0.5 text-xs text-slate-600">
                                    {myGroup.leaderId === user?.id
                                        ? "You are the leader. Only you can acknowledge group assignments."
                                        : `Leader: ${usersById[myGroup.leaderId]?.name || "Unknown"}. Only the leader can acknowledge group assignments.`}
                                </p>
                            </div>

                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleLeaveGroup(myGroup)}
                                className="text-red-600 hover:border-red-200 hover:bg-red-50"
                            >
                                Leave Group
                            </Button>
                        </div>

                        <div className="mt-4 space-y-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Members ({myGroup.memberIds.length})
                            </p>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {myGroup.memberIds.map((memberId) => {
                                    const member = usersById[memberId];
                                    if (!member) return null;
                                    const isLeader = member.id === myGroup.leaderId;

                                    return (
                                        <div
                                            key={member.id}
                                            className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5"
                                        >
                                            <div className="flex min-w-0 items-center gap-2.5">
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
                                                    {getInitials(member.name)}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-semibold text-slate-900">
                                                        {member.name}
                                                    </p>
                                                    <p className="truncate text-[11px] text-slate-500">
                                                        {member.email}
                                                    </p>
                                                </div>
                                            </div>

                                            {isLeader && (
                                                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                                                    <Crown size={11} />
                                                    Leader
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Create a new group */}
                        <form
                            onSubmit={handleCreateGroup}
                            noValidate
                            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                        >
                            <h3 className="text-sm font-bold text-slate-900">
                                Create a New Group
                            </h3>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Creating a group automatically makes you the group leader.
                            </p>

                            <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-start">
                                <div className="flex-1">
                                    <Input
                                        placeholder="e.g., Team Horizon"
                                        aria-label="New group name"
                                        value={groupName}
                                        onChange={(e) => {
                                            setGroupName(e.target.value);
                                            if (error) setError("");
                                        }}
                                        error={error}
                                    />
                                </div>

                                <Button type="submit" className="shrink-0 sm:mt-0.5">
                                    <Plus size={16} />
                                    Create Group
                                </Button>
                            </div>
                        </form>

                        {/* Join an existing group */}
                        <div>
                            <h3 className="mb-3 text-sm font-bold text-slate-900">
                                Join an Existing Group ({courseGroups.length})
                            </h3>

                            {courseGroups.length === 0 ? (
                                <EmptyState
                                    icon={Users}
                                    title="No groups in this course yet"
                                    description="Be the first to create a group above and invite your teammates."
                                />
                            ) : (
                                <div className="space-y-3">
                                    {courseGroups.map((group) => {
                                        const leader = usersById[group.leaderId];
                                        const members = group.memberIds
                                            .map((id) => usersById[id])
                                            .filter(Boolean);

                                        return (
                                            <div
                                                key={group.id}
                                                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                                            >
                                                <div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <h4 className="text-sm font-bold text-slate-900">
                                                            {group.name}
                                                        </h4>
                                                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                                                            <Crown size={11} />
                                                            Leader: {leader?.name || "Unknown"}
                                                        </span>
                                                    </div>

                                                    <p className="mt-1.5 text-xs text-slate-500">
                                                        Members ({members.length}):{" "}
                                                        {members.map((m) => m.name).join(", ")}
                                                    </p>
                                                </div>

                                                <Button
                                                    variant="secondary"
                                                    size="sm"
                                                    onClick={() => handleJoinGroup(group)}
                                                    className="shrink-0"
                                                >
                                                    <UserPlus size={14} />
                                                    Join Group
                                                </Button>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </Modal>
    );
};

export default GroupModal;
