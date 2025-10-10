import React from "react";
import { useNavigate } from "react-router-dom";

export function Undefined() {
    const navigate = useNavigate();

    return (
        <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '24px',
            minHeight: '100vh'
        }}>
            <div style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                padding: '80px 32px',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--border-light)',
                textAlign: 'center',
                animation: 'fadeInUp 0.3s ease-out'
            }}>
                <div style={{fontSize: '120px', marginBottom: '20px'}}>🔍</div>
                <h1 style={{
                    margin: '0 0 12px 0',
                    fontSize: '48px',
                    fontWeight: '700',
                    background: 'var(--gradient-primary)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                }}>
                    404
                </h1>
                <h2 style={{
                    margin: '0 0 16px 0',
                    fontSize: '24px',
                    fontWeight: '600',
                    color: 'var(--text-primary)'
                }}>
                    Page non trouvée
                </h2>
                <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '16px',
                    marginBottom: '32px'
                }}>
                    Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="btn-primary"
                    style={{
                        padding: '14px 32px',
                        fontSize: '16px',
                        fontWeight: '600'
                    }}
                >
                    ← Retour à l'accueil
                </button>
            </div>
        </div>
    );
}