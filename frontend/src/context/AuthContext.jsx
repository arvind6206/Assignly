import { createContext, useContext, useEffect, useState } from "react";

import initialUsers from "../data/user.json";
import { getData, removeData, saveData } from "../utils/localStorage";
import { generateId } from "../utils/helpers";
import {
    clearSessionToken,
    createSimulatedJwt,
    getSessionToken,
    parseSimulatedJwt,
    saveSessionToken
} from "../utils/jwt";

const AuthContext = createContext(null);

const USERS_STORAGE_KEY = "users";

const loadUsers = () => {
    const stored = getData(USERS_STORAGE_KEY);
    if (!Array.isArray(stored) || stored.length === 0) {
        return initialUsers;
    }

    // Ensure all seed users exist with passwords even if older Round 1 data was cached
    const byId = new Map(stored.map((u) => [u.id, u]));
    initialUsers.forEach((seedUser) => {
        const existing = byId.get(seedUser.id);
        if (!existing) {
            byId.set(seedUser.id, seedUser);
        } else if (!existing.password) {
            byId.set(seedUser.id, {
                ...seedUser,
                ...existing,
                password: seedUser.password
            });
        }
    });

    return Array.from(byId.values());
};

const resolveInitialSession = (allUsers) => {
    const token = getSessionToken();
    const payload = parseSimulatedJwt(token);
    if (!payload) {
        clearSessionToken();
        return { token: null, user: null };
    }

    const matchedUser = allUsers.find((item) => item.id === payload.sub) || null;
    if (!matchedUser) {
        clearSessionToken();
        removeData("userId");
        return { token: null, user: null };
    }

    return { token, user: matchedUser };
};

export const AuthProvider = ({ children }) => {
    const [users, setUsers] = useState(loadUsers);

    const [sessionState, setSessionState] = useState(() =>
        resolveInitialSession(loadUsers())
    );

    useEffect(() => {
        saveData(USERS_STORAGE_KEY, users);
    }, [users]);

    const establishSession = (account) => {
        const token = createSimulatedJwt(account);
        saveSessionToken(token);
        saveData("userId", account.id);
        setSessionState({ token, user: account });
        return account;
    };

    const login = (email, password) => {
        const cleanEmail = (email || "").trim().toLowerCase();
        const matched = users.find(
            (item) =>
                item.email.toLowerCase() === cleanEmail &&
                item.password === password
        );

        if (!matched) {
            return {
                success: false,
                error: "Invalid email or password. Please check your credentials."
            };
        }

        const loggedInUser = establishSession(matched);
        return { success: true, user: loggedInUser };
    };

    const register = ({ name, email, password, role }) => {
        const cleanEmail = (email || "").trim().toLowerCase();
        const duplicate = users.some(
            (item) => item.email.toLowerCase() === cleanEmail
        );

        if (duplicate) {
            return {
                success: false,
                error: "An account with this email address already exists."
            };
        }

        const newUser = {
            id: generateId(),
            name: name.trim(),
            email: cleanEmail,
            password,
            role
        };

        const updatedUsers = [...users, newUser];
        saveData(USERS_STORAGE_KEY, updatedUsers);
        setUsers(updatedUsers);

        const loggedInUser = establishSession(newUser);
        return { success: true, user: loggedInUser };
    };

    const logout = () => {
        clearSessionToken();
        removeData("userId");
        setSessionState({ token: null, user: null });
    };

    const { token: sessionToken, user } = sessionState;
    const isAuthenticated = Boolean(
        user && sessionToken && parseSimulatedJwt(sessionToken)
    );

    return (
        <AuthContext.Provider
            value={{
                user,
                users,
                sessionToken,
                isAuthenticated,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
