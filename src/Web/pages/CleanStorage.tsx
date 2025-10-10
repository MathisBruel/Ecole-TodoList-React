import React, {useState} from "react";
import {useNavigate} from "react-router-dom";

export function CleanStorage() {
    const navigate = useNavigate();
    const [isCleared, setIsCleared] = useState(false);

    const handleClean = () => {
        if (window.confirm('⚠️ Êtes-vous vraiment sûr de vouloir supprimer toutes les tâches ?')) {
            localStorage.clear();
            setIsCleared(true);
            
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div style={{
                background: 'white',
                padding: '40px',
                borderRadius: '20px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                textAlign: 'center',
                maxWidth: '600px',
                width: '100%'
            }}>
                <h1 style={{
                    color: '#333',
                    marginBottom: '20px',
                    fontSize: '28px'
                }}>
                    🧹 Nettoyer le LocalStorage
                </h1>
                
                {!isCleared ? (
                    <>
                        <div style={{
                            background: '#fef3c7',
                            borderLeft: '4px solid #f59e0b',
                            padding: '15px',
                            borderRadius: '8px',
                            marginBottom: '20px',
                            textAlign: 'left'
                        }}>
                            <strong style={{color: '#f59e0b'}}>⚠️ Attention !</strong><br/>
                            Cette action va supprimer TOUTES les tâches du localStorage.<br/>
                            Vous devrez les recréer et réassigner les utilisateurs.
                        </div>

                        <p style={{
                            color: '#666',
                            lineHeight: '1.6',
                            marginBottom: '30px'
                        }}>
                            Suite à la correction des UUIDs, il faut nettoyer le localStorage<br/>
                            pour que les utilisateurs assignés s'affichent correctement.
                        </p>

                        <div style={{
                            display: 'flex',
                            gap: '15px',
                            justifyContent: 'center'
                        }}>
                            <button
                                onClick={handleClean}
                                style={{
                                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '15px 40px',
                                    borderRadius: '12px',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.6)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.4)';
                                }}
                            >
                                🗑️ Nettoyer maintenant
                            </button>

                            <button
                                onClick={() => navigate('/')}
                                style={{
                                    background: 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '15px 40px',
                                    borderRadius: '12px',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    boxShadow: '0 4px 15px rgba(100, 116, 139, 0.4)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(100, 116, 139, 0.6)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(100, 116, 139, 0.4)';
                                }}
                            >
                                ← Retour
                            </button>
                        </div>
                    </>
                ) : (
                    <div style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        padding: '30px',
                        borderRadius: '12px',
                        color: 'white',
                        fontSize: '18px',
                        animation: 'fadeIn 0.5s'
                    }}>
                        <div style={{fontSize: '48px', marginBottom: '15px'}}>✅</div>
                        <div style={{fontWeight: 'bold', marginBottom: '10px'}}>
                            LocalStorage nettoyé avec succès !
                        </div>
                        <small>Redirection vers la page de connexion...</small>
                    </div>
                )}
            </div>
        </div>
    );
}

