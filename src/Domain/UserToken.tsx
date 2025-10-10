export interface UserToken {
    token: string;
    userId: string;
    username: string;
    email: string;
    expiresAt: Date;
}

export function generateToken(userId: string, username: string, email: string): UserToken {
    // Générer un token aléatoire sécurisé
    const randomBytes = crypto.getRandomValues(new Uint8Array(32));
    const token = Array.from(randomBytes)
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');

    // Le token expire dans 1 heure
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1);

    return {
        token,
        userId,
        username,
        email,
        expiresAt
    };
}

export function isTokenValid(userToken: UserToken): boolean {
    return new Date() < userToken.expiresAt;
}

