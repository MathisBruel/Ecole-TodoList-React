import React from 'react';
import {Navigate} from 'react-router-dom';
import {isAuthenticated} from '../../Domain/AuthGuard';

interface PublicRouteProps {
    children: React.ReactElement;
}

/**
 * Composant guard pour les routes publiques (comme login)
 * Redirige vers / si l'utilisateur est déjà authentifié
 */
export function PublicRoute({children}: PublicRouteProps) {
    if (isAuthenticated()) {
        return <Navigate to="/" replace />;
    }

    return children;
}
