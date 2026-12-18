import { getTodayDateString } from "./helpers";

/**
 * Validate a YYYY-MM-DD string represents a real calendar date.
 */
export const isValidDateString = (value) => {
    if (!value || typeof value !== "string") return false;

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
    if (!match) return false;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    const date = new Date(year, month - 1, day);
    return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
    );
};

/**
 * Validate that a URL points to Google Drive or Google Docs over HTTP/HTTPS.
 */
export const isValidGoogleDriveUrl = (value) => {
    if (!value || typeof value !== "string") return false;

    try {
        const parsed = new URL(value.trim());
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
            return false;
        }

        const host = parsed.hostname.toLowerCase();
        return (
            host === "drive.google.com" ||
            host.endsWith(".drive.google.com") ||
            host === "docs.google.com" ||
            host.endsWith(".docs.google.com")
        );
    } catch {
        return false;
    }
};

/**
 * Validate assignment creation/edit form fields.
 * Returns { isValid: boolean, errors: Record<string, string> }.
 */
export const validateAssignmentForm = (
    data,
    { isEdit = false, originalDueDate = "" } = {}
) => {
    const errors = {};

    const title = (data.title || "").trim();
    if (!title) {
        errors.title = "Assignment title is required.";
    } else if (title.length < 3) {
        errors.title = "Title must be at least 3 characters.";
    } else if (title.length > 120) {
        errors.title = "Title must be 120 characters or fewer.";
    }

    const description = (data.description || "").trim();
    if (!description) {
        errors.description = "Assignment description is required.";
    } else if (description.length < 10) {
        errors.description = "Description must be at least 10 characters.";
    } else if (description.length > 1000) {
        errors.description = "Description must be 1000 characters or fewer.";
    }

    const dueDate = (data.dueDate || "").trim();
    if (!dueDate) {
        errors.dueDate = "Due date is required.";
    } else if (!isValidDateString(dueDate)) {
        errors.dueDate = "Please enter a valid due date.";
    } else if (!isEdit || dueDate !== originalDueDate) {
        if (dueDate < getTodayDateString()) {
            errors.dueDate = "Due date cannot be in the past.";
        }
    }

    const driveLink = (data.driveLink || "").trim();
    if (!driveLink) {
        errors.driveLink = "Google Drive submission link is required.";
    } else if (!isValidGoogleDriveUrl(driveLink)) {
        errors.driveLink =
            "Please enter a valid Google Drive URL (e.g., https://drive.google.com/...).";
    }

    if (!Array.isArray(data.assignedTo) || data.assignedTo.length === 0) {
        errors.assignedTo = "Please assign this assignment to at least one student.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};
