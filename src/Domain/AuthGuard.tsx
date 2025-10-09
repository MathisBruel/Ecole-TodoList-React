import {getUserToken} from "../Infra/LocalStorageUserRepo";
import {isTokenValid} from "./UserToken";

/**
 * Vérifie si l'utilisateur est authentifié
 * @returns true si l'utilisateur est connecté avec un token valide
 */
export function isAuthenticated(): boolean {
    const token = getUserToken();
    if (!token) return false;
    return isTokenValid(token);
}

/**
 * Récupère l'ID de l'utilisateur connecté
 * @returns l'ID de l'utilisateur ou null si non connecté
 */
export function getCurrentUserId(): string | null {
    const token = getUserToken();
    if (!token || !isTokenValid(token)) return null;
    return token.userId;
}

