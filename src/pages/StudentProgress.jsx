import DashboardLayout from "../components/layout/DashboardLayout";
import StudentProgressView from "../components/student/StudentProgress";

const StudentProgress = () => {
    return (
        <DashboardLayout title="My Progress">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    My Progress
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Track your overall submission rate and distinguish submitted, pending, and overdue work.
                </p>
            </div>

            <StudentProgressView />
        </DashboardLayout>
    );
};

export default StudentProgress;
