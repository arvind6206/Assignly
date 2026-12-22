import { parseDeadlineDate } from "./helpers";

/**
 * Validate standard email format.
 */
export const isValidEmail = (value) => {
    if (!value || typeof value !== "string") return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
};

/**
 * Validate a date-time string ("YYYY-MM-DDTHH:mm") or date string.
 */
export const isValidDeadlineString = (value) => {
    if (!value || typeof value !== "string") return false;
    const parsed = parseDeadlineDate(value);
    return parsed !== null;
};

/**
 * Validate that a URL is a valid OneDrive / SharePoint HTTP(S) link.
 */
export const isValidOneDriveUrl = (value) => {
    if (!value || typeof value !== "string") return false;

    try {
        const parsed = new URL(value.trim());
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
            return false;
        }

        const host = parsed.hostname.toLowerCase();
        return (
            host === "onedrive.live.com" ||
            host === "1drv.ms" ||
            host.endsWith(".onedrive.com") ||
            host === "onedrive.com" ||
            host.endsWith(".sharepoint.com")
        );
    } catch {
        return false;
    }
};

/**
 * Validate Login form fields.
 */
export const validateLoginForm = ({ email, password }) => {
    const errors = {};

    const cleanEmail = (email || "").trim();
    if (!cleanEmail) {
        errors.email = "Email address is required.";
    } else if (!isValidEmail(cleanEmail)) {
        errors.email = "Please enter a valid email address.";
    }

    if (!password) {
        errors.password = "Password is required.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

/**
 * Validate Register form fields.
 */
export const validateRegisterForm = ({
    name,
    email,
    password,
    confirmPassword,
    role
}) => {
    const errors = {};

    const cleanName = (name || "").trim();
    if (!cleanName) {
        errors.name = "Full name is required.";
    } else if (cleanName.length < 2) {
        errors.name = "Name must be at least 2 characters.";
    } else if (cleanName.length > 80) {
        errors.name = "Name must be 80 characters or fewer.";
    }

    const cleanEmail = (email || "").trim();
    if (!cleanEmail) {
        errors.email = "Email address is required.";
    } else if (!isValidEmail(cleanEmail)) {
        errors.email = "Please enter a valid email address.";
    }

    if (!password) {
        errors.password = "Password is required.";
    } else if (password.length < 6) {
        errors.password = "Password must be at least 6 characters.";
    }

    if (!confirmPassword) {
        errors.confirmPassword = "Please confirm your password.";
    } else if (confirmPassword !== password) {
        errors.confirmPassword = "Passwords do not match.";
    }

    if (role !== "student" && role !== "admin") {
        errors.role = "Please choose Student or Professor.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

/**
 * Validate assignment creation/edit form fields.
 */
export const validateAssignmentForm = (
    data,
    { isEdit = false, originalDeadline = "" } = {}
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

    const deadline = (data.deadline || "").trim();
    if (!deadline) {
        errors.deadline = "Deadline date and time are required.";
    } else if (!isValidDeadlineString(deadline)) {
        errors.deadline = "Please enter a valid deadline date and time.";
    } else if (!isEdit || deadline !== originalDeadline) {
        const parsed = parseDeadlineDate(deadline);
        if (parsed && parsed <= new Date()) {
            errors.deadline = "Deadline must be in the future.";
        }
    }

    const oneDriveLink = (data.oneDriveLink || "").trim();
    if (!oneDriveLink) {
        errors.oneDriveLink = "OneDrive submission link is required.";
    } else if (!isValidOneDriveUrl(oneDriveLink)) {
        errors.oneDriveLink =
            "Please enter a valid OneDrive or SharePoint URL (e.g., https://onedrive.live.com/... or https://1drv.ms/...).";
    }

    if (data.submissionType !== "individual" && data.submissionType !== "group") {
        errors.submissionType = "Please select Individual or Group submission type.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

/**
 * Validate course creation form fields.
 */
export const validateCourseForm = ({ code, title, semester, description }) => {
    const errors = {};

    const cleanCode = (code || "").trim();
    if (!cleanCode) {
        errors.code = "Course code is required (e.g., CS301).";
    } else if (cleanCode.length < 2 || cleanCode.length > 16) {
        errors.code = "Course code must be between 2 and 16 characters.";
    }

    const cleanTitle = (title || "").trim();
    if (!cleanTitle) {
        errors.title = "Course title is required.";
    } else if (cleanTitle.length < 3 || cleanTitle.length > 100) {
        errors.title = "Course title must be between 3 and 100 characters.";
    }

    const cleanSemester = (semester || "").trim();
    if (!cleanSemester) {
        errors.semester = "Semester is required (e.g., Fall 2026).";
    }

    const cleanDescription = (description || "").trim();
    if (!cleanDescription) {
        errors.description = "Course description is required.";
    } else if (cleanDescription.length < 10) {
        errors.description = "Description must be at least 10 characters.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

/**
 * Validate group creation form fields.
 */
export const validateGroupForm = ({ name }) => {
    const errors = {};
    const cleanName = (name || "").trim();

    if (!cleanName) {
        errors.name = "Group name is required.";
    } else if (cleanName.length < 2) {
        errors.name = "Group name must be at least 2 characters.";
    } else if (cleanName.length > 50) {
        errors.name = "Group name must be 50 characters or fewer.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};
