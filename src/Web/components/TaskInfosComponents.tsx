import {Task} from "../../Domain/Task";
import {StateConfig} from "../../Domain/StateType";
import {PriorityConfig} from "../../Domain/PriorityType";
import {useNavigate} from "react-router-dom";
import {useState, useRef, useEffect} from "react";
import { users } from "../../Domain/Users";
import {addAssignedUser, removeAssignedUser, editDescription} from "../../App/EditTask";
import {getTaskByUUID} from "../../Domain/Tasks";
import ReactDOM from "react-dom";

export function TaskInfosComponents({task, onUpdate}: {task: Task | undefined; onUpdate?: () => void}) {
    const navigate = useNavigate();
    const [editField, setEditField] = useState<string | null>(null);
    const [editValue, setEditValue] = useState<string | number | null>(null);
    const [showUserSelect, setShowUserSelect] = useState(false);
    const [searchUser, setSearchUser] = useState("");
    const userSelectBtnRef = useRef<HTMLButtonElement>(null);
    const [userSelectPos, setUserSelectPos] = useState<{top: number, left: number, openUp: boolean}>({top: 0, left: 0, openUp: false});

    useEffect(() => {
        if (showUserSelect && userSelectBtnRef.current) {
            const rect = userSelectBtnRef.current.getBoundingClientRect();
            const dropdownHeight = 300;
            const spaceBelow = window.innerHeight - rect.bottom;
            const openUp = spaceBelow < dropdownHeight;
            setUserSelectPos({
                top: openUp ? rect.top - dropdownHeight : rect.bottom,
                left: rect.left,
                openUp
            });
            setSearchUser("");
        }
    }, [showUserSelect]);

    useEffect(() => {
        if (showUserSelect) {
            const handleClickOutside = (e: MouseEvent) => {
                const target = e.target as HTMLElement;
                if (!target.closest('.user-select-modal') && !target.closest('button[data-user-select-btn]')) {
                    setShowUserSelect(false);
                }
            };
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [showUserSelect]);

    if (!task) {
        return (
            <div style={{
                maxWidth: '800px',
                margin: '0 auto',
                padding: '48px 24px',
                textAlign: 'center'
            }}>
                <div style={{
                    background: 'var(--bg-card)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '48px',
                    boxShadow: 'var(--shadow-md)'
                }}>
                    <h1 style={{fontSize: '24px', marginBottom: '16px'}}>❌ Tâche non trouvée</h1>
                    <p style={{color: 'var(--text-secondary)', marginBottom: '24px'}}>
                        Cette tâche n'existe pas ou a été supprimée.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="btn-primary"
                        style={{padding: '12px 28px'}}
                    >
                        Retour à l'accueil
                    </button>
                </div>
            </div>
        );
    }

    const statusConfig = StateConfig[task.state];
    const priorityConfig = PriorityConfig[task.priority];

    const handleSaveDescription = () => {
        if (!task) return;
        const editedTask = getTaskByUUID(task.uuid);
        if (!editedTask) {
            alert('Erreur de sauvegarde : impossible de trouver la tâche à modifier');
            return;
        }

        const result = editDescription(editedTask, editValue as string);
        if (!result) {
            alert('Erreur de sauvegarde : la description doit contenir au moins 3 caractères');
            return;
        }

        setEditField(null);
        if (onUpdate) onUpdate();
    };

    const handleAddUser = (user: import("../../Domain/User").User) => {
        if (!task) return;
        const editedTask = getTaskByUUID(task.uuid);
        if (!editedTask) {
            alert('Erreur de sauvegarde : impossible de trouver la tâche à modifier');
            return;
        }

        const result = addAssignedUser(editedTask, user);
        if (!result) {
            return;
        }

        setShowUserSelect(false);
        setSearchUser("");
        if (onUpdate) onUpdate();
    };

    const handleRemoveUser = (user: import("../../Domain/User").User) => {
        if (!task) return;
        const editedTask = getTaskByUUID(task.uuid);
        if (!editedTask) {
            alert('Erreur de sauvegarde : impossible de trouver la tâche à modifier');
            return;
        }

        const result = removeAssignedUser(editedTask, user);
        if (!result) {
            alert('Erreur de sauvegarde : impossible de retirer l\'utilisateur');
            return;
        }

        if (onUpdate) onUpdate();
    };

    return (
        <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '32px 24px',
            minHeight: '100vh'
        }}>
            {/* Header avec bouton retour */}
            <div style={{marginBottom: '24px', animation: 'fadeInUp 0.3s ease-out'}}>
                <button
                    onClick={() => navigate('/')}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 12px',
                        borderRadius: 'var(--radius-md)',
                        transition: 'var(--transition-normal)',
                        fontFamily: 'Poppins, sans-serif'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--bg-hover)';
                        e.currentTarget.style.color = 'var(--text-primary)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--text-secondary)';
                    }}
                >
                    <span>←</span> Retour à la liste
                </button>
            </div>

            {/* Carte principale */}
            <div style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--border-light)',
                overflow: 'hidden',
                animation: 'fadeInUp 0.4s ease-out'
            }}>
                {/* En-tête de la carte */}
                <div style={{
                    padding: '32px',
                    borderBottom: '1px solid var(--border-light)',
                    background: 'var(--bg-hover)'
                }}>
                    <h1 style={{
                        fontSize: '28px',
                        fontWeight: '700',
                        marginBottom: '12px',
                        color: 'var(--text-primary)'
                    }}>
                        {task.title}
                    </h1>
                    <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap'}}>
                        <span style={{
                            ...getBadgeStyle(statusConfig.class),
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}>
                            {statusConfig.icon} {statusConfig.label}
                        </span>
                        <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '6px 14px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '13px',
                            fontWeight: '600',
                            background: priorityConfig.color + '20',
                            color: priorityConfig.color,
                            border: `2px solid ${priorityConfig.color}`
                        }}>
                            {priorityConfig.icon} {priorityConfig.label}
                        </span>
                    </div>
                </div>

                {/* Corps de la carte */}
                <div style={{padding: '32px'}}>
                    {/* Description */}
                    <div style={{marginBottom: '28px'}}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            marginBottom: '12px',
                            color: 'var(--text-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                            📝 Description
                        </h3>
                        {editField === 'description' ? (
                            <div style={{display: 'flex', gap: '8px'}}>
                                <textarea
                                    value={editValue ?? ""}
                                    onChange={e => setEditValue(e.target.value)}
                                    className="edit-input"
                                    style={{resize: 'vertical', minHeight: '24px', width: '100%'}}
                                />
                                <button className="icon-btn" onClick={handleSaveDescription} title="Sauvegarder">
                                    <span style={{fontSize: '1em'}}>✔️</span>
                                </button>
                            </div>
                        ) : (
                            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                <span style={{
                                    color: 'var(--text-secondary)',
                                    lineHeight: '1.7',
                                    fontSize: '15px'
                                }}>
                                    {task.description || 'Aucune description'}
                                </span>
                                <button className="icon-btn" onClick={() => {
                                    setEditField('description');
                                    setEditValue(task.description ?? "");
                                }} title="Modifier la description">
                                    <span style={{fontSize: '1em', opacity: 0.7}}>✏️</span>
                                </button>
                            </div>
                        )}
                    </div>

                    <div style={{marginBottom: '28px', position: 'relative'}}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            marginBottom: '16px',
                            color: 'var(--text-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                            👥 Personnes assignées
                        </h3>
                        <div style={{display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap'}}>
                            {task.assignedUsers.length === 0 && (
                                <span style={{
                                    color: '#94a3b8',
                                    fontSize: '14px',
                                    fontStyle: 'italic',
                                    padding: '8px 0'
                                }}>Aucune personne assignée</span>
                            )}
                            {task.assignedUsers.map(user => (
                                <div key={user.uuid} style={{
                                    position: 'relative',
                                    display: 'inline-block',
                                    transition: 'transform 0.2s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    <div style={{
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        borderRadius: '12px',
                                        padding: '10px 16px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                                        border: '2px solid #fff',
                                        minWidth: '140px'
                                    }}>
                                        <span style={{
                                            background: 'rgba(255, 255, 255, 0.25)',
                                            borderRadius: '50%',
                                            width: 36,
                                            height: 36,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 700,
                                            fontSize: 15,
                                            color: '#fff',
                                            flexShrink: 0
                                        }}>
                                            {user.username[0].toUpperCase()}
                                        </span>
                                        <div style={{flex: 1, minWidth: 0}}>
                                            <div style={{
                                                color: '#fff',
                                                fontWeight: 600,
                                                fontSize: '14px',
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis'
                                            }}>{user.username}</div>
                                        </div>
                                        <button
                                            style={{
                                                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                                color: '#fff',
                                                border: '2px solid #fff',
                                                borderRadius: '50%',
                                                width: 22,
                                                height: 22,
                                                fontSize: 13,
                                                fontWeight: 700,
                                                cursor: 'pointer',
                                                lineHeight: '1',
                                                padding: 0,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                boxShadow: '0 2px 6px rgba(239, 68, 68, 0.5)',
                                                transition: 'transform 0.2s',
                                                flexShrink: 0
                                            }}
                                            title={`Retirer ${user.username}`}
                                            onClick={e => { e.stopPropagation(); handleRemoveUser(user); }}
                                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15) rotate(90deg)'}
                                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
                                        >×</button>
                                    </div>
                                </div>
                            ))}
                            <button
                                ref={userSelectBtnRef}
                                data-user-select-btn
                                style={{
                                    background: 'var(--gradient-primary)',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: 'var(--radius-md)',
                                    padding: '12px 24px',
                                    fontSize: 14,
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    boxShadow: 'var(--shadow-md)',
                                    transition: 'all 0.2s',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}
                                title="Ajouter une personne"
                                onClick={e => { e.stopPropagation(); setShowUserSelect(!showUserSelect); }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                                }}
                            >
                                <span style={{fontSize: '16px'}}>+</span>
                                <span>Ajouter</span>
                            </button>
                            {showUserSelect && ReactDOM.createPortal(
                                <div className="user-select-modal" style={{
                                    position: 'fixed',
                                    top: userSelectPos.top,
                                    left: userSelectPos.left,
                                    zIndex: 9999,
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    boxShadow: 'var(--shadow-lg)',
                                    padding: '16px',
                                    width: '280px',
                                    animation: 'fadeIn 0.15s ease-out'
                                }}>
                                    <div style={{
                                        marginBottom: 12,
                                        fontSize: '14px',
                                        fontWeight: 600,
                                        color: 'var(--text-primary)'
                                    }}>
                                        Ajouter une personne
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Rechercher..."
                                        value={searchUser}
                                        onChange={(e) => setSearchUser(e.target.value)}
                                        onClick={(e) => e.stopPropagation()}
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid var(--border-color)',
                                            borderRadius: 'var(--radius-sm)',
                                            fontSize: '14px',
                                            marginBottom: '10px',
                                            background: 'var(--bg-main)',
                                            color: 'var(--text-primary)',
                                            outline: 'none',
                                            transition: 'var(--transition-fast)'
                                        }}
                                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-primary)'}
                                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                                    />
                                    <div style={{
                                        maxHeight: '200px',
                                        overflowY: 'auto',
                                        overflowX: 'hidden'
                                    }}>
                                        {users
                                            .filter(u => !task.assignedUsers.some(au => au.uuid === u.uuid))
                                            .filter(u => 
                                                searchUser === "" || 
                                                u.username.toLowerCase().includes(searchUser.toLowerCase()) ||
                                                u.email.toLowerCase().includes(searchUser.toLowerCase())
                                            )
                                            .map(user => (
                                            <div 
                                                key={user.uuid} 
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 10,
                                                    padding: '10px',
                                                    cursor: 'pointer',
                                                    borderRadius: 'var(--radius-sm)',
                                                    transition: 'var(--transition-fast)',
                                                    marginBottom: '4px'
                                                }} 
                                                onClick={() => handleAddUser(user)}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.background = 'var(--bg-hover)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.background = 'transparent';
                                                }}
                                            >
                                                <span style={{
                                                    background: 'var(--gradient-primary)',
                                                    borderRadius: '50%',
                                                    width: 36,
                                                    height: 36,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontWeight: 600,
                                                    fontSize: 14,
                                                    color: '#fff',
                                                    flexShrink: 0
                                                }}>{user.username[0].toUpperCase()}</span>
                                                <div style={{flex: 1, minWidth: 0}}>
                                                    <div style={{
                                                        fontWeight: 500,
                                                        fontSize: '14px',
                                                        color: 'var(--text-primary)',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        whiteSpace: 'nowrap'
                                                    }}>{user.username}</div>
                                                    <div style={{
                                                        fontSize: '12px',
                                                        color: 'var(--text-secondary)',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        whiteSpace: 'nowrap'
                                                    }}>{user.email}</div>
                                                </div>
                                            </div>
                                        ))}
                                        {users.filter(u => !task.assignedUsers.some(au => au.uuid === u.uuid))
                                            .filter(u => 
                                                searchUser === "" || 
                                                u.username.toLowerCase().includes(searchUser.toLowerCase()) ||
                                                u.email.toLowerCase().includes(searchUser.toLowerCase())
                                            ).length === 0 && (
                                            <div style={{
                                                color: 'var(--text-secondary)',
                                                fontSize: 13,
                                                textAlign: 'center',
                                                padding: '20px 12px',
                                                fontStyle: 'italic'
                                            }}>
                                                {searchUser ? 'Aucun résultat' : 'Tous les utilisateurs sont déjà assignés'}
                                            </div>
                                        )}
                                    </div>
                                </div>, document.body
                            )}
                        </div>
                    </div>

                    {/* Grid d'informations */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '20px',
                        marginTop: '28px'
                    }}>
                        {/* Date limite */}
                        <InfoCard
                            icon="📅"
                            label="Date limite"
                            value={
                                task.deadlineDate
                                    ? task.deadlineDate.toLocaleDateString('fr-FR', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric'
                                    })
                                    : 'Aucune date limite'
                            }
                        />
                        <InfoCard
                            icon="🎯"
                            label="Créée le"
                            value={task.createdAt.toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            })}
                            subtitle={task.createdAt.toLocaleTimeString('fr-FR', {
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        />

                        {/* Dernière mise à jour */}
                        <InfoCard
                            icon="🔄"
                            label="Mis à jour le"
                            value={task.updatedAt.toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            })}
                            subtitle={task.updatedAt.toLocaleTimeString('fr-FR', {
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        />

                        {/* UUID */}
                        <InfoCard
                            icon="🔑"
                            label="Identifiant"
                            value={task.uuid.slice(0, 8) + '...'}
                            subtitle={task.uuid}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

// Composant pour les cartes d'information
function InfoCard({icon, label, value, subtitle}: {
    icon: string;
    label: string;
    value: string;
    subtitle?: string;
}) {
    return (
        <div style={{
            background: 'var(--bg-hover)',
            padding: '20px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-light)',
            transition: 'var(--transition-normal)'
        }}>
            <div style={{
                fontSize: '20px',
                marginBottom: '8px'
            }}>
                {icon}
            </div>
            <div style={{
                fontSize: '12px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                color: 'var(--text-secondary)',
                marginBottom: '6px'
            }}>
                {label}
            </div>
            <div style={{
                fontSize: '15px',
                fontWeight: '600',
                color: 'var(--text-primary)',
                marginBottom: subtitle ? '4px' : '0'
            }}>
                {value}
            </div>
            {subtitle && (
                <div style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    wordBreak: 'break-all'
                }}>
                    {subtitle}
                </div>
            )}
        </div>
    );
}

// Fonction utilitaire pour les styles de badge
function getBadgeStyle(className: string): React.CSSProperties {
    const baseStyle: React.CSSProperties = {
        padding: '6px 14px',
        borderRadius: 'var(--radius-full)',
        fontSize: '13px',
        fontWeight: '600',
        border: '2px solid transparent'
    };

    if (className === 'todo') {
        return {
            ...baseStyle,
            background: 'linear-gradient(135deg, #F0F4F8, #E2E8F0)',
            color: '#4A5568',
            borderColor: '#CBD5E0'
        };
    } else if (className === 'in-progress') {
        return {
            ...baseStyle,
            background: 'linear-gradient(135deg, #FEF5E7, #FEEBC8)',
            color: '#D69E2E',
            borderColor: '#F6E05E'
        };
    } else if (className === 'done') {
        return {
            ...baseStyle,
            background: 'linear-gradient(135deg, #F0FFF4, #C6F6D5)',
            color: '#38A169',
            borderColor: '#9AE6B4'
        };
    }

    return baseStyle;
}
