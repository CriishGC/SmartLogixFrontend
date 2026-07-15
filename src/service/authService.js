import { loginRequest, registerRequest } from "../api/authApi";

export async function login({ credential, password }) {
    const cleanCredential = credential.trim();
    const cleanPassword = password.trim();

    if (!cleanCredential || !cleanPassword) {
        throw new Error("Ingrese usuario y password");
    }

    return loginRequest({
        credential: cleanCredential,
        password: cleanPassword
    });
}

export async function register({ username, email, password }) {
    const cleanUsername = username.trim();
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanUsername || !cleanEmail || !cleanPassword) {
        throw new Error("Todos los campos son obligatorios");
    }

    if (cleanPassword.length < 6) {
        throw new Error("La contraseña debe tener al menos 6 caracteres");
    }

    return registerRequest({
        username: cleanUsername,
        email: cleanEmail,
        password: cleanPassword
    });
}

export function saveLoginSession(loginResponse) {
    if (!loginResponse?.token) {
        throw new Error("El backend no entregó token");
    }

    localStorage.setItem("token", loginResponse.token);

    /*
     * Se guarda solo información auxiliar.
     * Username y rol se obtienen siempre desde el JWT.
     */
    localStorage.setItem(
        "user",
        JSON.stringify({
            tokenType: loginResponse.tokenType || "Bearer",
            expiresInMs: loginResponse.expiresInMs
        })
    );
}

export function getSaveToken() {
    return localStorage.getItem("token");
}

export function getSaveUser() {
    const token = getSaveToken();
    const payload = getJwtPayload(token);

    if (!payload?.sub || !payload?.role) {
        return null;
    }

    if (payload.exp && Date.now() >= payload.exp * 1000) {
        clearLogin();
        return null;
    }

    const savedData = getStoredUserData();

    return {
        username: payload.sub,
        role: payload.role,
        tokenType: savedData?.tokenType || "Bearer",
        expiresInMs: savedData?.expiresInMs
    };
}

export function getAuthorizationHeader() {
    const token = getSaveToken();
    const user = getSaveUser();

    if (!token || !user) {
        return null;
    }

    return `${user.tokenType} ${token}`;
}

export function getRequiredAuthorizationHeader() {
    const authorizationHeader = getAuthorizationHeader();

    if (!authorizationHeader) {
        throw new Error("No hay una sesión válida guardada");
    }

    return authorizationHeader;
}

export function clearLogin() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

function getStoredUserData() {
    try {
        return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
        return {};
    }
}

/*
 * Decodifica el contenido del JWT solamente para mostrar
 * la interfaz correcta.
 *
 * La autorización real sigue estando en el API Gateway.
 */
function getJwtPayload(token) {
    if (!token) {
        return null;
    }

    try {
        const parts = token.split(".");

        if (parts.length !== 3) {
            return null;
        }

        const base64Payload = parts[1]
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        const paddedPayload = base64Payload.padEnd(
            Math.ceil(base64Payload.length / 4) * 4,
            "="
        );

        const jsonPayload = decodeURIComponent(
            Array.prototype.map.call(
                atob(paddedPayload),
                (character) =>
                    `%${(`00${character.charCodeAt(0).toString(16)}`).slice(-2)}`
            ).join("")
        );

        return JSON.parse(jsonPayload);
    } catch {
        return null;
    }
}