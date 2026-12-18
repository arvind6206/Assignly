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
 * Format an ISO timestamp as "DD Mon YYYY, HH:MM AM/PM".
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
 * Check whether an assignment dueDate (YYYY-MM-DD) has passed end-of-day.
 */
export const isOverdue = (dueDate) => {
    if (!dueDate) return false;

    const deadline = new Date(`${dueDate}T23:59:59.999`);
    if (Number.isNaN(deadline.getTime())) return false;

    return new Date() > deadline;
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
