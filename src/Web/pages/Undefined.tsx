import React from "react";
import "./styles/Undefined.css";

export function Undefined() {
    return (
        <div className="error-404">
            <h1>404</h1>
            <p>Oups\! La page que vous cherchez n'existe pas.</p>
            <a href="/" className="home-link">Retour à l'accueil</a>
        </div>
    );
}