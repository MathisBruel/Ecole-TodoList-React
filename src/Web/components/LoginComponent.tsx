import {onLogin} from "../../App/Login";
import React, {useState} from "react";
import {useNavigate} from "react-router-dom";


export function LoginComponent() {
    const [errorMessage, setErrorMessage] = useState<string>('');
    const navigate = useNavigate();

    function onLoginClick(e: React.MouseEvent<HTMLButtonElement>) {
        e.preventDefault();
        setErrorMessage(''); // Réinitialiser le message d'erreur

        const username = (document.getElementById('username') as HTMLInputElement)?.value;
        const password = (document.getElementById('password') as HTMLInputElement)?.value;

        if (!username || !password) {
            setErrorMessage('Veuillez entrer un nom d\'utilisateur et un mot de passe valides');
            return;
        }

        const user = onLogin(username, password);
        if (user) {
            navigate('/');
        } else {
            setErrorMessage('Nom d\'utilisateur ou mot de passe incorrect');
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h2>Bienvenue</h2>
                    <p>Connectez-vous à votre compte</p>
                </div>
                <form className="login-form">
                    <div className="form-group">
                        <label htmlFor="username">Nom d'utilisateur</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Entrez votre nom d'utilisateur"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Mot de passe</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Entrez votre mot de passe"
                            required
                        />
                    </div>
                    {errorMessage && (
                        <div className="error-message">
                            {errorMessage}
                        </div>
                    )}
                    <button type="submit" className="login-btn" onClick={onLoginClick}>
                        Se connecter
                    </button>
                </form>
            </div>
        </div>
    );
}