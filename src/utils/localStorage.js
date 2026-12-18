export const saveData = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

export const getData = (key) => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error("Error reading localStorage:", error);
        return null;
    }
};

export const removeData = (key) => {
    localStorage.removeItem(key);
};