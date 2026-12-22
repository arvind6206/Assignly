import {
    BookOpen,
    ClipboardList,
    Users,
    CheckCircle2,
    TrendingUp
} from "lucide-react";

import StatCard from "../common/StatCard";
import { useAssignments } from "../../context/AssignmentContext";
import { calculatePercentage } from "../../utils/helpers";

const AdminStats = () => {
    const { courses, myAssignments, getAssignmentProgressStats } = useAssignments();

    const uniqueStudents = new Set();
    courses.forEach((course) => {
        course.enrolledStudents.forEach((id) => uniqueStudents.add(id));
    });

    let totalSubmitted = 0;
    let totalExpected = 0;

    myAssignments.forEach((assignment) => {
        const { submittedCount, totalCount } =
            getAssignmentProgressStats(assignment);
        totalSubmitted += submittedCount;
        totalExpected += totalCount;
    });

    const overallCompletion = calculatePercentage(totalSubmitted, totalExpected);

    return (
        <section
            aria-label="Professor statistics"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
            <StatCard
                title="Courses Taught"
                value={courses.length}
                subtitle="Active this semester"
                icon={BookOpen}
                color="indigo"
            />
            <StatCard
                title="Assignments"
                value={myAssignments.length}
                subtitle="Across your courses"
                icon={ClipboardList}
                color="slate"
            />
            <StatCard
                title="Enrolled Students"
                value={uniqueStudents.size}
                subtitle="Unique learners"
                icon={Users}
                color="indigo"
            />
            <StatCard
                title="Acknowledgements"
                value={totalSubmitted}
                subtitle={`Out of ${totalExpected} expected`}
                icon={CheckCircle2}
                color="green"
            />
            <StatCard
                title="Completion Rate"
                value={`${overallCompletion}%`}
                subtitle="Overall across courses"
                icon={TrendingUp}
                color="amber"
            />
        </section>
    );
};

export default AdminStats;
