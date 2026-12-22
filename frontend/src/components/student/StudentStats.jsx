import {
    BookOpen,
    CheckCircle2,
    Clock,
    AlertCircle,
    TrendingUp
} from "lucide-react";

import StatCard from "../common/StatCard";
import { useAssignments } from "../../context/AssignmentContext";
import { calculatePercentage, isOverdue } from "../../utils/helpers";

const StudentStats = () => {
    const { courses, myAssignments, getSubmissionStatus } = useAssignments();

    const totalAssigned = myAssignments.length;
    let submitted = 0;
    let overdue = 0;
    let pending = 0;

    myAssignments.forEach((assignment) => {
        const status = getSubmissionStatus(assignment.id);
        if (status === "submitted") {
            submitted += 1;
        } else if (isOverdue(assignment.deadline)) {
            overdue += 1;
        } else {
            pending += 1;
        }
    });

    const completion = calculatePercentage(submitted, totalAssigned);

    return (
        <section
            aria-label="Student statistics"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
            <StatCard
                title="Enrolled Courses"
                value={courses.length}
                subtitle="Fall 2026 semester"
                icon={BookOpen}
                color="indigo"
            />
            <StatCard
                title="Submitted"
                value={submitted}
                subtitle={`Of ${totalAssigned} assignments`}
                icon={CheckCircle2}
                color="green"
            />
            <StatCard
                title="Pending"
                value={pending}
                subtitle="Upcoming deadlines"
                icon={Clock}
                color="amber"
            />
            <StatCard
                title="Overdue"
                value={overdue}
                subtitle="Past deadline"
                icon={AlertCircle}
                color="red"
            />
            <StatCard
                title="Completion Rate"
                value={`${completion}%`}
                subtitle={`${submitted} of ${totalAssigned} acknowledged`}
                icon={TrendingUp}
                color="indigo"
            />
        </section>
    );
};

export default StudentStats;
