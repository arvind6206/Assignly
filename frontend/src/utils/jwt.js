import { getData, removeData, saveData } from "./localStorage";

const TOKEN_STORAGE_KEY = "assignly_token";
const SIMULATED_SECRET_TAG = "assignly-sim-jwt-v1";

const toBase64Url = (input) => {
    const bytes = new TextEncoder().encode(input);
    let binary = "";
    bytes.forEach((b) => {
        binary += String.fromCharCode(b);
    });
    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
};

const fromBase64Url = (input) => {
    const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
};

/**
 * Create a simulated JWT-style token (header.payload.signature) for local session persistence.
 */
export const createSimulatedJwt = (user, expiresInHours = 24) => {
    const now = Date.now();
    const header = { alg: "HS256-SIM", typ: "JWT" };
    const payload = {
        sub: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        iat: now,
        exp: now + expiresInHours * 60 * 60 * 1000
    };

    const encodedHeader = toBase64Url(JSON.stringify(header));
    const encodedPayload = toBase64Url(JSON.stringify(payload));
    const signature = toBase64Url(`${SIMULATED_SECRET_TAG}:${user.id}:${now}`);

    return `${encodedHeader}.${encodedPayload}.${signature}`;
};

/**
 * Decode and validate a simulated JWT-style token.
 * Returns the payload object if valid and unexpired, or null otherwise.
 */
export const parseSimulatedJwt = (token) => {
    if (!token || typeof token !== "string") return null;

    const parts = token.split(".");
    if (parts.length !== 3) return null;

    try {
        const header = JSON.parse(fromBase64Url(parts[0]));
        const payload = JSON.parse(fromBase64Url(parts[1]));
        const signatureText = fromBase64Url(parts[2]);

        if (header?.typ !== "JWT" || !payload?.sub || !payload?.role) {
            return null;
        }

        if (!signatureText.startsWith(`${SIMULATED_SECRET_TAG}:`)) {
            return null;
        }

        if (typeof payload.exp !== "number" || Date.now() > payload.exp) {
            return null;
        }

        return payload;
    } catch {
        return null;
    }
};

export const saveSessionToken = (token) => saveData(TOKEN_STORAGE_KEY, token);

export const getSessionToken = () => {
    const raw = getData(TOKEN_STORAGE_KEY);
    return typeof raw === "string" ? raw : null;
};

export const clearSessionToken = () => removeData(TOKEN_STORAGE_KEY);
