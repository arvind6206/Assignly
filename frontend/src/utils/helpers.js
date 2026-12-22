/**
 * Calculate rounded completion percentage; returns 0 when total is zero or negative.
 */
export const calculatePercentage = (completed, total) => {
    if (!total || total <= 0) return 0;

    return Math.min(100, Math.max(0, Math.round((completed / total) * 100)));
};

/**
 * Format a date string or Date instance as "DD Mon YYYY".
 */
export const formatDate = (date) => {
    if (!date) return "N/A";

    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "N/A";

    return parsed.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
};

/**
 * Format an ISO timestamp or datetime-local string as "DD Mon YYYY, HH:MM AM/PM".
 */
export const formatDateTime = (date) => {
    if (!date) return "N/A";

    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "N/A";

    return parsed.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
};

/**
 * Parse a deadline string ("YYYY-MM-DDTHH:mm" or "YYYY-MM-DD") into a Date.
 */
export const parseDeadlineDate = (deadline) => {
    if (!deadline || typeof deadline !== "string") return null;

    const trimmed = deadline.trim();
    const normalized = trimmed.includes("T")
        ? trimmed
        : `${trimmed}T23:59:59.999`;

    const parsed = new Date(normalized);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
};

/**
 * Format an assignment deadline (date and time) for display.
 */
export const formatDeadline = (deadline) => {
    const parsed = parseDeadlineDate(deadline);
    if (!parsed) return "N/A";

    return parsed.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
};

/**
 * Return current local datetime formatted for <input type="datetime-local"> (YYYY-MM-DDTHH:mm).
 */
export const getCurrentDateTimeLocal = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}`;
};

/**
 * Return today's local date formatted as YYYY-MM-DD.
 */
export const getTodayDateString = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

/**
 * Check whether an assignment deadline (date & time, or date) has passed.
 */
export const isOverdue = (deadline) => {
    const parsed = parseDeadlineDate(deadline);
    if (!parsed) return false;

    return new Date() > parsed;
};

/**
 * Extract up to 2 uppercase initials from a full name.
 */
export const getInitials = (name) => {
    if (!name || typeof name !== "string") return "?";

    return (
        name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part.charAt(0))
            .join("")
            .toUpperCase() || "?"
    );
};

/**
 * Generate a unique identifier with fallback if crypto.randomUUID is unavailable.
 */
export const generateId = () => {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};
