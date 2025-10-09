import React from 'react';
import {Navigate} from 'react-router-dom';
import {isAuthenticated} from '../../Domain/AuthGuard';

interface ProtectedRouteProps {
    children: React.ReactElement;
}

/**
 * Composant guard qui protège les routes nécessitant une authentification
 * Redirige vers /login si l'utilisateur n'est pas authentifié
 */
export function ProtectedRoute({children}: ProtectedRouteProps) {
    if (!isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

