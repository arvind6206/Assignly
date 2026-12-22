import { createContext, useContext, useEffect, useState } from "react";

import initialCourses from "../data/courses.json";
import initialGroups from "../data/groups.json";
import initialAssignments from "../data/assignment.json";
import initialSubmissions from "../data/submissions.json";
import { getData, saveData } from "../utils/localStorage";
import { generateId } from "../utils/helpers";
import { useAuth } from "./AuthContext";

const AssignmentContext = createContext(null);

const isValidCoursesArray = (value) =>
    Array.isArray(value) &&
    value.every(
        (item) =>
            item &&
            typeof item === "object" &&
            item.id &&
            item.professorId &&
            Array.isArray(item.enrolledStudents)
    );

const isValidGroupsArray = (value) =>
    Array.isArray(value) &&
    value.every(
        (item) =>
            item &&
            typeof item === "object" &&
            item.id &&
            item.courseId &&
            item.leaderId &&
            Array.isArray(item.memberIds)
    );

const isValidAssignmentsArray = (value) =>
    Array.isArray(value) &&
    value.every(
        (item) =>
            item &&
            typeof item === "object" &&
            item.id &&
            item.courseId &&
            item.deadline &&
            item.oneDriveLink &&
            item.submissionType
    );

const isValidSubmissionsArray = (value) =>
    Array.isArray(value) &&
    value.every(
        (item) =>
            item &&
            typeof item === "object" &&
            item.id &&
            item.assignmentId &&
            item.submissionType &&
            item.submittedAt
    );

export const AssignmentProvider = ({ children }) => {
    const { user } = useAuth();

    const [courses, setCourses] = useState(() => {
        const stored = getData("courses");
        return isValidCoursesArray(stored) ? stored : initialCourses;
    });

    const [groups, setGroups] = useState(() => {
        const stored = getData("groups");
        return isValidGroupsArray(stored) ? stored : initialGroups;
    });

    const [assignments, setAssignments] = useState(() => {
        const stored = getData("assignments");
        return isValidAssignmentsArray(stored) ? stored : initialAssignments;
    });

    const [submissions, setSubmissions] = useState(() => {
        const stored = getData("submissions");
        return isValidSubmissionsArray(stored) ? stored : initialSubmissions;
    });

    // Ensure localStorage is seeded with valid Round 2 schema
    useEffect(() => {
        if (!isValidCoursesArray(getData("courses"))) {
            saveData("courses", initialCourses);
        }
        if (!isValidGroupsArray(getData("groups"))) {
            saveData("groups", initialGroups);
        }
        if (!isValidAssignmentsArray(getData("assignments"))) {
            saveData("assignments", initialAssignments);
        }
        if (!isValidSubmissionsArray(getData("submissions"))) {
            saveData("submissions", initialSubmissions);
        }
    }, []);

    const saveCourses = (updated) => {
        saveData("courses", updated);
        setCourses(updated);
    };

    const saveGroups = (updated) => {
        saveData("groups", updated);
        setGroups(updated);
    };

    const saveAssignments = (updated) => {
        saveData("assignments", updated);
        setAssignments(updated);
    };

    const saveSubmissions = (updated) => {
        saveData("submissions", updated);
        setSubmissions(updated);
    };

    // Courses scoped to the current user
    const myCourses = courses.filter((course) => {
        if (!user) return false;
        if (user.role === "admin") return course.professorId === user.id;
        return course.enrolledStudents.includes(user.id);
    });

    const myCourseIds = new Set(myCourses.map((course) => course.id));

    // Assignments scoped to courses the user teaches or is enrolled in
    const myAssignments = assignments.filter(
        (assignment) => user && myCourseIds.has(assignment.courseId)
    );

    const getCourseById = (courseId) =>
        myCourses.find((course) => course.id === courseId) || null;

    const getCourseAssignments = (courseId) =>
        myAssignments.filter((assignment) => assignment.courseId === courseId);

    const getCourseGroups = (courseId) =>
        groups.filter((group) => group.courseId === courseId);

    const getUserGroupForCourse = (courseId, studentId = user?.id) => {
        if (!studentId || !courseId) return null;
        return (
            groups.find(
                (group) =>
                    group.courseId === courseId &&
                    group.memberIds.includes(studentId)
            ) || null
        );
    };

    // Professor: Create a new course
    const createCourse = ({
        code,
        title,
        semester,
        description,
        color = "indigo",
        enrolledStudents = []
    }) => {
        if (user?.role !== "admin") return null;

        const newCourse = {
            id: generateId(),
            code: code.trim().toUpperCase(),
            title: title.trim(),
            semester: semester.trim(),
            description: description.trim(),
            professorId: user.id,
            enrolledStudents: [...new Set(enrolledStudents)],
            color
        };

        saveCourses([newCourse, ...courses]);
        return newCourse;
    };

    // Student: Enroll in an available course
    const enrollInCourse = (courseId) => {
        if (user?.role !== "student") {
            return { success: false, error: "Only students can enroll in courses." };
        }

        const targetCourse = courses.find((c) => c.id === courseId);
        if (!targetCourse) {
            return { success: false, error: "Course not found." };
        }

        if (targetCourse.enrolledStudents.includes(user.id)) {
            return { success: false, error: "You are already enrolled in this course." };
        }

        const updatedCourses = courses.map((course) =>
            course.id === courseId
                ? {
                      ...course,
                      enrolledStudents: [...course.enrolledStudents, user.id]
                  }
                : course
        );

        saveCourses(updatedCourses);
        return { success: true, course: targetCourse };
    };

    // Student: Create a group inside a course (creator becomes leader)
    const createGroup = (courseId, name) => {
        if (user?.role !== "student") {
            return { success: false, error: "Only students can create groups." };
        }

        const course = getCourseById(courseId);
        if (!course) {
            return { success: false, error: "You must be enrolled in this course." };
        }

        if (getUserGroupForCourse(courseId, user.id)) {
            return {
                success: false,
                error: "You are already a member of a group in this course."
            };
        }

        const cleanName = (name || "").trim();
        const duplicateName = getCourseGroups(courseId).some(
            (group) => group.name.toLowerCase() === cleanName.toLowerCase()
        );
        if (duplicateName) {
            return {
                success: false,
                error: "A group with this name already exists in this course."
            };
        }

        const newGroup = {
            id: generateId(),
            courseId,
            name: cleanName,
            leaderId: user.id,
            memberIds: [user.id],
            createdAt: new Date().toISOString()
        };

        saveGroups([...groups, newGroup]);
        return { success: true, group: newGroup };
    };

    // Student: Join an existing group in a course
    const joinGroup = (groupId) => {
        if (user?.role !== "student") {
            return { success: false, error: "Only students can join groups." };
        }

        const targetGroup = groups.find((g) => g.id === groupId);
        if (!targetGroup) {
            return { success: false, error: "Group not found." };
        }

        const course = getCourseById(targetGroup.courseId);
        if (!course) {
            return { success: false, error: "You must be enrolled in this course first." };
        }

        if (getUserGroupForCourse(targetGroup.courseId, user.id)) {
            return {
                success: false,
                error: "You are already in a group for this course."
            };
        }

        const updatedGroup = {
            ...targetGroup,
            memberIds: [...targetGroup.memberIds, user.id]
        };

        saveGroups(
            groups.map((g) => (g.id === groupId ? updatedGroup : g))
        );

        return { success: true, group: updatedGroup };
    };

    // Student: Leave a group (if not locked by an existing submission, or non-leader)
    const leaveGroup = (groupId) => {
        if (user?.role !== "student") {
            return { success: false, error: "Only students can leave groups." };
        }

        const targetGroup = groups.find((g) => g.id === groupId);
        if (!targetGroup || !targetGroup.memberIds.includes(user.id)) {
            return { success: false, error: "You are not a member of this group." };
        }

        const hasGroupSubmissions = submissions.some(
            (s) => s.submissionType === "group" && s.groupId === groupId
        );
        if (hasGroupSubmissions && targetGroup.memberIds.length === 1) {
            return {
                success: false,
                error: "Cannot disband a group that already has recorded submissions."
            };
        }

        const remainingMembers = targetGroup.memberIds.filter(
            (id) => id !== user.id
        );

        if (remainingMembers.length === 0) {
            saveGroups(groups.filter((g) => g.id !== groupId));
            return { success: true };
        }

        const nextLeaderId =
            targetGroup.leaderId === user.id
                ? remainingMembers[0]
                : targetGroup.leaderId;

        saveGroups(
            groups.map((g) =>
                g.id === groupId
                    ? { ...g, memberIds: remainingMembers, leaderId: nextLeaderId }
                    : g
            )
        );

        return { success: true };
    };

    // Professor: Create an assignment inside a taught course
    const createAssignment = ({
        courseId,
        title,
        description,
        deadline,
        oneDriveLink,
        submissionType
    }) => {
        if (user?.role !== "admin") return null;

        const course = getCourseById(courseId);
        if (!course) return null;

        const newAssignment = {
            id: generateId(),
            courseId,
            title: title.trim(),
            description: description.trim(),
            deadline,
            oneDriveLink: oneDriveLink.trim(),
            submissionType,
            createdBy: user.id,
            createdAt: new Date().toISOString()
        };

        saveAssignments([newAssignment, ...assignments]);
        return newAssignment;
    };

    // Professor: Update assignment fields
    const updateAssignment = (assignmentId, data) => {
        if (user?.role !== "admin") return false;

        const existing = myAssignments.find((item) => item.id === assignmentId);
        if (!existing) return false;

        const updatedAssignment = {
            ...existing,
            title: data.title.trim(),
            description: data.description.trim(),
            deadline: data.deadline,
            oneDriveLink: data.oneDriveLink.trim(),
            submissionType: data.submissionType
        };

        saveAssignments(
            assignments.map((item) =>
                item.id === assignmentId ? updatedAssignment : item
            )
        );

        // If submissionType changed, remove incompatible submissions for this assignment
        if (existing.submissionType !== data.submissionType) {
            saveSubmissions(
                submissions.filter((sub) => sub.assignmentId !== assignmentId)
            );
        }

        return true;
    };

    // Professor: Delete assignment and its submissions
    const deleteAssignment = (assignmentId) => {
        if (user?.role !== "admin") return false;

        const existing = myAssignments.find((item) => item.id === assignmentId);
        if (!existing) return false;

        saveAssignments(assignments.filter((item) => item.id !== assignmentId));
        saveSubmissions(
            submissions.filter((sub) => sub.assignmentId !== assignmentId)
        );

        return true;
    };

    // Submissions for an assignment matching its submissionType
    const getAssignmentSubmissions = (assignmentId) => {
        const assignment = myAssignments.find((item) => item.id === assignmentId);
        if (!assignment) return [];

        return submissions.filter(
            (sub) =>
                sub.assignmentId === assignmentId &&
                sub.submissionType === assignment.submissionType
        );
    };

    // Get group submission record for a group assignment
    const getGroupSubmissionRecord = (assignmentId, groupId) => {
        if (!groupId) return null;

        return (
            getAssignmentSubmissions(assignmentId).find(
                (sub) => sub.submissionType === "group" && sub.groupId === groupId
            ) || null
        );
    };

    // Get submission record for a student (checks individual record or their group's record)
    const getSubmissionRecord = (assignmentId, studentId = user?.id) => {
        if (!studentId) return null;

        const assignment = myAssignments.find((item) => item.id === assignmentId);
        if (!assignment) return null;

        if (assignment.submissionType === "group") {
            const studentGroup = getUserGroupForCourse(
                assignment.courseId,
                studentId
            );
            if (!studentGroup) return null;
            return getGroupSubmissionRecord(assignmentId, studentGroup.id);
        }

        return (
            getAssignmentSubmissions(assignmentId).find(
                (sub) =>
                    sub.submissionType === "individual" &&
                    sub.studentId === studentId
            ) || null
        );
    };

    const getSubmissionStatus = (assignmentId, studentId = user?.id) => {
        return getSubmissionRecord(assignmentId, studentId)
            ? "submitted"
            : "pending";
    };

    // Calculate submitted / total counts for an assignment (students or groups)
    const getAssignmentProgressStats = (assignment) => {
        if (!assignment) {
            return { submittedCount: 0, totalCount: 0, unitLabel: "students" };
        }

        const course = courses.find((c) => c.id === assignment.courseId);
        const assignmentSubs = getAssignmentSubmissions(assignment.id);

        if (assignment.submissionType === "group") {
            const courseGroups = getCourseGroups(assignment.courseId);
            const groupIds = new Set(courseGroups.map((g) => g.id));
            const submittedGroups = new Set(
                assignmentSubs
                    .filter((s) => groupIds.has(s.groupId))
                    .map((s) => s.groupId)
            );
            return {
                submittedCount: submittedGroups.size,
                totalCount: courseGroups.length,
                unitLabel: "groups"
            };
        }

        const enrolledIds = new Set(course?.enrolledStudents || []);
        const submittedStudents = new Set(
            assignmentSubs
                .filter((s) => enrolledIds.has(s.studentId))
                .map((s) => s.studentId)
        );
        return {
            submittedCount: submittedStudents.size,
            totalCount: enrolledIds.size,
            unitLabel: "students"
        };
    };

    // Student: Acknowledge submission (Individual or Group Leader only)
    const submitAssignment = (assignmentId) => {
        if (user?.role !== "student") {
            return { success: false, error: "Only students can submit assignments." };
        }

        const assignment = myAssignments.find((item) => item.id === assignmentId);
        if (!assignment) {
            return { success: false, error: "Assignment not found in your enrolled courses." };
        }

        if (assignment.submissionType === "group") {
            const group = getUserGroupForCourse(assignment.courseId, user.id);
            if (!group) {
                return {
                    success: false,
                    error: "You are not part of any group. Create or join one to submit this assignment."
                };
            }

            if (group.leaderId !== user.id) {
                return {
                    success: false,
                    error: "Only the group leader can acknowledge a group assignment."
                };
            }

            if (getGroupSubmissionRecord(assignmentId, group.id)) {
                return {
                    success: false,
                    error: "Your group has already acknowledged this assignment."
                };
            }

            const newSubmission = {
                id: generateId(),
                assignmentId,
                courseId: assignment.courseId,
                submissionType: "group",
                groupId: group.id,
                acknowledgedBy: user.id,
                submittedAt: new Date().toISOString()
            };

            saveSubmissions([...submissions, newSubmission]);
            return { success: true, submission: newSubmission };
        }

        // Individual submission
        if (getSubmissionRecord(assignmentId, user.id)) {
            return {
                success: false,
                error: "You have already acknowledged this assignment."
            };
        }

        const newSubmission = {
            id: generateId(),
            assignmentId,
            courseId: assignment.courseId,
            submissionType: "individual",
            studentId: user.id,
            acknowledgedBy: user.id,
            submittedAt: new Date().toISOString()
        };

        saveSubmissions([...submissions, newSubmission]);
        return { success: true, submission: newSubmission };
    };

    return (
        <AssignmentContext.Provider
            value={{
                courses: myCourses,
                allCourses: courses,
                groups,
                myAssignments,
                getCourseById,
                getCourseAssignments,
                getCourseGroups,
                getUserGroupForCourse,
                createCourse,
                enrollInCourse,
                createGroup,
                joinGroup,
                leaveGroup,
                createAssignment,
                updateAssignment,
                deleteAssignment,
                getAssignmentSubmissions,
                getGroupSubmissionRecord,
                getSubmissionRecord,
                getSubmissionStatus,
                getAssignmentProgressStats,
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
