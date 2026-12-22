import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCourseAssignments from "./pages/AdminCourseAssignments";
import AdminAssignments from "./pages/AdminAssignments";
import AdminStudents from "./pages/AdminStudents";
import StudentDashboard from "./pages/StudentDashboard";
import StudentCourseAssignments from "./pages/StudentCourseAssignments";
import StudentAssignments from "./pages/StudentAssignments";
import StudentGroups from "./pages/StudentGroups";
import StudentProgress from "./pages/StudentProgress";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./routes/ProtectedRoute";

const App = () => {
    return (
        <>
            <Toaster position="top-right" />

            <Routes>
                <Route path="/" element={<Login />} />

                {/* Professor routes */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute allowedRole="admin">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/courses/:courseId"
                    element={
                        <ProtectedRoute allowedRole="admin">
                            <AdminCourseAssignments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/assignments"
                    element={
                        <ProtectedRoute allowedRole="admin">
                            <AdminAssignments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/students"
                    element={
                        <ProtectedRoute allowedRole="admin">
                            <AdminStudents />
                        </ProtectedRoute>
                    }
                />

                {/* Student routes */}
                <Route
                    path="/student"
                    element={
                        <ProtectedRoute allowedRole="student">
                            <StudentDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/courses/:courseId"
                    element={
                        <ProtectedRoute allowedRole="student">
                            <StudentCourseAssignments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/assignments"
                    element={
                        <ProtectedRoute allowedRole="student">
                            <StudentAssignments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/groups"
                    element={
                        <ProtectedRoute allowedRole="student">
                            <StudentGroups />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/progress"
                    element={
                        <ProtectedRoute allowedRole="student">
                            <StudentProgress />
                        </ProtectedRoute>
                    }
                />

                {/* Invalid route fallback */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
};

export default App;
