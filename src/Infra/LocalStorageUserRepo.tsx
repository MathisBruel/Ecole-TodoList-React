import {UserToken} from "../Domain/UserToken";

const USER_TOKEN_KEY = 'userToken';

export function saveUserToken(userToken: UserToken): void {
    const tokenData = {
        token: userToken.token,
        userId: userToken.userId,
        username: userToken.username,
        email: userToken.email,
        expiresAt: userToken.expiresAt.toISOString()
    };
    localStorage.setItem(USER_TOKEN_KEY, JSON.stringify(tokenData));
}

export function getUserToken(): UserToken | null {
    const tokenData = localStorage.getItem(USER_TOKEN_KEY);
    if (!tokenData) return null;

    try {
        const parsed = JSON.parse(tokenData);
        return {
            token: parsed.token,
            userId: parsed.userId,
            username: parsed.username,
            email: parsed.email,
            expiresAt: new Date(parsed.expiresAt)
        };
    } catch (e) {
        return null;
    }
}

export function removeUserToken(): void {
    localStorage.removeItem(USER_TOKEN_KEY);
}

export function isUserLoggedIn(): boolean {
    const token = getUserToken();
    if (!token) return false;

    // Vérifier si le token est encore valide
    const isValid = new Date() < token.expiresAt;

    // Si le token a expiré, le supprimer
    if (!isValid) {
        removeUserToken();
    }

    return isValid;
}

