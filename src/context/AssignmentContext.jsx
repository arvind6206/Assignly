import { createContext, useContext, useEffect, useState } from "react";

import initialAssignments from "../data/assignment.json";
import initialSubmissions from "../data/submissions.json";
import { getData, saveData } from "../utils/localStorage";
import { generateId } from "../utils/helpers";
import { useAuth } from "./AuthContext";

const AssignmentContext = createContext(null);

const isValidArray = (value) =>
    Array.isArray(value) && value.every((item) => item && typeof item === "object" && item.id);

export const AssignmentProvider = ({ children }) => {
    const { user } = useAuth();

    const [assignments, setAssignments] = useState(() => {
        const stored = getData("assignments");
        return isValidArray(stored) ? stored : initialAssignments;
    });

    const [submissions, setSubmissions] = useState(() => {
        const stored = getData("submissions");
        return isValidArray(stored) ? stored : initialSubmissions;
    });

    // Seed localStorage on initial load if missing or invalid
    useEffect(() => {
        const storedAssignments = getData("assignments");
        if (!isValidArray(storedAssignments)) {
            saveData("assignments", initialAssignments);
        }

        const storedSubmissions = getData("submissions");
        if (!isValidArray(storedSubmissions)) {
            saveData("submissions", initialSubmissions);
        }
    }, []);

    const saveAssignments = (updatedAssignments) => {
        const persisted = saveData("assignments", updatedAssignments);
        setAssignments(updatedAssignments);
        return persisted;
    };

    const saveSubmissions = (updatedSubmissions) => {
        const persisted = saveData("submissions", updatedSubmissions);
        setSubmissions(updatedSubmissions);
        return persisted;
    };

    // Assignments scoped to the currently logged-in user
    const myAssignments = assignments.filter((assignment) => {
        if (!user) return false;

        if (user.role === "admin") {
            return assignment.createdBy === user.id;
        }

        return Array.isArray(assignment.assignedTo) && assignment.assignedTo.includes(user.id);
    });

    // Create assignment (Professor only)
    const createAssignment = (data) => {
        if (user?.role !== "admin") return null;

        const newAssignment = {
            id: generateId(),
            title: data.title.trim(),
            description: data.description.trim(),
            dueDate: data.dueDate,
            driveLink: data.driveLink.trim(),
            assignedTo: [...new Set(data.assignedTo)],
            createdBy: user.id,
            createdAt: new Date().toISOString()
        };

        saveAssignments([newAssignment, ...assignments]);
        return newAssignment;
    };

    // Update assignment (Professor only, creator scoped)
    const updateAssignment = (assignmentId, data) => {
        if (user?.role !== "admin") return false;

        const assignment = myAssignments.find((item) => item.id === assignmentId);
        if (!assignment) return false;

        const updatedAssignedTo = [...new Set(data.assignedTo)];

        const updatedAssignment = {
            ...assignment,
            title: data.title.trim(),
            description: data.description.trim(),
            dueDate: data.dueDate,
            driveLink: data.driveLink.trim(),
            assignedTo: updatedAssignedTo
        };

        const updatedAssignments = assignments.map((item) =>
            item.id === assignmentId ? updatedAssignment : item
        );

        // Preserve submissions for remaining students; remove for unassigned students
        const updatedSubmissions = submissions.filter(
            (submission) =>
                submission.assignmentId !== assignmentId ||
                updatedAssignedTo.includes(submission.studentId)
        );

        saveAssignments(updatedAssignments);
        saveSubmissions(updatedSubmissions);

        return true;
    };

    // Delete assignment and associated submissions (Professor only, creator scoped)
    const deleteAssignment = (assignmentId) => {
        if (user?.role !== "admin") return false;

        const assignment = myAssignments.find((item) => item.id === assignmentId);
        if (!assignment) return false;

        saveAssignments(assignments.filter((item) => item.id !== assignmentId));
        saveSubmissions(submissions.filter((item) => item.assignmentId !== assignmentId));

        return true;
    };

    // Get submissions visible to the current user for a given assignment
    const getAssignmentSubmissions = (assignmentId) => {
        const assignment = myAssignments.find((item) => item.id === assignmentId);
        if (!assignment) return [];

        return submissions.filter(
            (item) =>
                item.assignmentId === assignmentId &&
                assignment.assignedTo.includes(item.studentId) &&
                (user.role === "admin" || item.studentId === user.id)
        );
    };

    // Get single submission record (includes submittedAt) or null
    const getSubmissionRecord = (assignmentId, studentId = user?.id) => {
        if (!studentId) return null;

        return (
            getAssignmentSubmissions(assignmentId).find(
                (item) => item.studentId === studentId
            ) || null
        );
    };

    // Check submission status ("submitted" | "pending")
    const getSubmissionStatus = (assignmentId, studentId = user?.id) => {
        return getSubmissionRecord(assignmentId, studentId) ? "submitted" : "pending";
    };

    // Confirm student submission (prevents duplicates)
    const submitAssignment = (assignmentId) => {
        if (user?.role !== "student") return false;

        const assignment = myAssignments.find((item) => item.id === assignmentId);
        if (!assignment) return false;

        if (getSubmissionStatus(assignmentId) === "submitted") {
            return false;
        }

        const newSubmission = {
            id: generateId(),
            assignmentId,
            studentId: user.id,
            status: "submitted",
            submittedAt: new Date().toISOString()
        };

        saveSubmissions([...submissions, newSubmission]);
        return true;
    };

    return (
        <AssignmentContext.Provider
            value={{
                myAssignments,
                createAssignment,
                updateAssignment,
                deleteAssignment,
                getAssignmentSubmissions,
                getSubmissionRecord,
                getSubmissionStatus,
                submitAssignment
            }}
        >
            {children}
        </AssignmentContext.Provider>
    );
};

export const useAssignments = () => {
    return useContext(AssignmentContext);
};
