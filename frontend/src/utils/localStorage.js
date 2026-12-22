/**
 * Persist a JSON-serializable value to localStorage.
 * Returns true if the write succeeded, false otherwise.
 */
export const saveData = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`Error writing "${key}" to localStorage:`, error);
        return false;
    }
};

/**
 * Read and parse a JSON value from localStorage.
 * Returns null if missing, invalid JSON, or storage is unavailable.
 */
export const getData = (key) => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error(`Error reading "${key}" from localStorage:`, error);
        return null;
    }
};

/**
 * Remove a key from localStorage safely.
 */
export const removeData = (key) => {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error(`Error removing "${key}" from localStorage:`, error);
        return false;
    }
};
