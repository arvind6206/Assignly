import {
    ClipboardList,
    Users,
    CheckCircle2,
    Clock,
    TrendingUp
} from "lucide-react";

import StatCard from "../common/StatCard";
import { useAssignments } from "../../context/AssignmentContext";
import { calculatePercentage } from "../../utils/helpers";

const AdminStats = () => {
    const { myAssignments, getAssignmentSubmissions } = useAssignments();

    const totalAssignments = myAssignments.length;

    const uniqueStudentIds = new Set();
    let totalExpected = 0;
    let totalCompleted = 0;

    myAssignments.forEach((assignment) => {
        const assigned = Array.isArray(assignment.assignedTo)
            ? assignment.assignedTo
            : [];

        assigned.forEach((studentId) => uniqueStudentIds.add(studentId));
        totalExpected += assigned.length;
        totalCompleted += getAssignmentSubmissions(assignment.id).length;
    });

    const totalPending = Math.max(0, totalExpected - totalCompleted);
    const overallCompletion = calculatePercentage(totalCompleted, totalExpected);

    return (
        <section aria-label="Professor statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <StatCard
                title="Total Assignments"
                value={totalAssignments}
                subtitle="Created by you"
                icon={ClipboardList}
                color="indigo"
            />
            <StatCard
                title="Assigned Students"
                value={uniqueStudentIds.size}
                subtitle="Unique students"
                icon={Users}
                color="slate"
            />
            <StatCard
                title="Completed"
                value={totalCompleted}
                subtitle="Submissions received"
                icon={CheckCircle2}
                color="green"
            />
            <StatCard
                title="Pending"
                value={totalPending}
                subtitle="Awaiting submission"
                icon={Clock}
                color="amber"
            />
            <StatCard
                title="Completion Rate"
                value={`${overallCompletion}%`}
                subtitle={`${totalCompleted} of ${totalExpected} tasks`}
                icon={TrendingUp}
                color="indigo"
            />
        </section>
    );
};

export default AdminStats;
