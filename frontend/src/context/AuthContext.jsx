import { createContext, useContext, useState } from "react";
import users from "../data/user.json";

import {
    saveData,
    getData,
    removeData
} from "../utils/localStorage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const userId = getData("userId");

        return users.find((user) => user.id === userId) || null;
    });

    const login = (userId) => {
        const selectedUser = users.find(
            (user) => user.id === userId
        );

        if (!selectedUser) {
            return null;
        }

        saveData("userId", selectedUser.id);
        setUser(selectedUser);

        return selectedUser;
    };

    const logout = () => {
        removeData("userId");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};