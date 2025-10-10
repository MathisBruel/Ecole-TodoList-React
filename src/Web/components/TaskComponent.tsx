import {Task} from "../../Domain/Task";
import {StateType, StateConfig} from "../../Domain/StateType";
import {PriorityType, PriorityConfig} from "../../Domain/PriorityType";
import React, {useState, useRef, useEffect} from "react";
import ReactDOM from "react-dom";
import {editDeadlineDate, editTitle, editStatus, editPriority, addAssignedUser, removeAssignedUser} from "../../App/EditTask";
import {getTask} from "../../Domain/Tasks";
import {isTitleValid, isDeadlineValid} from "../../Domain/Task";
import { users } from "../../Domain/Users";

export function TaskComponent({task, onDelete, onUpdate}: {
    task: Task,
    onDelete: (title: string) => void,
    onUpdate: () => void
}) {
    const [editField, setEditField] = useState<null | 'title' | 'deadline'>(null);
    const [editValue, setEditValue] = useState<string>("");
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [showPriorityDropdown, setShowPriorityDropdown] = useState(false);
    const [showUserSelect, setShowUserSelect] = useState(false);
    const [searchUser, setSearchUser] = useState("");
    const priorityBtnRef = useRef<HTMLButtonElement>(null);
    const statusBtnRef = useRef<HTMLButtonElement>(null);
    const userSelectBtnRef = useRef<HTMLButtonElement>(null);
    const [dropdownPos, setDropdownPos] = useState<{top: number, left: number, openUp: boolean}>({top: 0, left: 0, openUp: false});
    const [statusDropdownPos, setStatusDropdownPos] = useState<{top: number, left: number, openUp: boolean}>({top: 0, left: 0, openUp: false});
    const [userSelectPos, setUserSelectPos] = useState<{top: number, left: number, openUp: boolean}>({top: 0, left: 0, openUp: false});

    useEffect(() => {
        if (showPriorityDropdown && priorityBtnRef.current) {
            const rect = priorityBtnRef.current.getBoundingClientRect();
            const dropdownHeight = 180; // hauteur estimée du menu
            const spaceBelow = window.innerHeight - rect.bottom;
            const openUp = spaceBelow < dropdownHeight;
            setDropdownPos({
                top: openUp ? rect.top - dropdownHeight : rect.bottom,
                left: rect.left,
                openUp
            });
        }
    }, [showPriorityDropdown]);

    useEffect(() => {
        if (showStatusDropdown && statusBtnRef.current) {
            const rect = statusBtnRef.current.getBoundingClientRect();
            const dropdownHeight = 180;
            const spaceBelow = window.innerHeight - rect.bottom;
            const openUp = spaceBelow < dropdownHeight;
            setStatusDropdownPos({
                top: openUp ? rect.top - dropdownHeight : rect.bottom,
                left: rect.left,
                openUp
            });
        }
    }, [showStatusDropdown]);

    // Fermer le menu déroulant si on scroll
    useEffect(() => {
        if (showPriorityDropdown) {
            const handleScroll = () => setShowPriorityDropdown(false);
            window.addEventListener('scroll', handleScroll, true);
            return () => window.removeEventListener('scroll', handleScroll, true);
        }
    }, [showPriorityDropdown]);

    useEffect(() => {
        if (showStatusDropdown) {
            const handleScroll = () => setShowStatusDropdown(false);
            window.addEventListener('scroll', handleScroll, true);
            return () => window.removeEventListener('scroll', handleScroll, true);
        }
    }, [showStatusDropdown]);

    useEffect(() => {
        if (showUserSelect && userSelectBtnRef.current) {
            const rect = userSelectBtnRef.current.getBoundingClientRect();
            const dropdownHeight = 280;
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

    function handleClickDelete(e: React.MouseEvent<HTMLButtonElement>) {
        e.preventDefault();
        e.stopPropagation();
        onDelete(task.title);
    }

    function handleEdit(field: 'title' | 'deadline', e?: React.MouseEvent) {
        if (e) e.stopPropagation();
        setEditField(field);
        if (field === 'deadline') {
            setEditValue(task.deadlineDate ? task.deadlineDate.toISOString().slice(0, 10) : "");
        } else {
            setEditValue((task as any)[field] ?? "");
        }
    }

    function handleSave(title: string, field: 'title' | 'deadline', e?: React.MouseEvent) {
        if (e) e.stopPropagation();

        const editedTask: Task | undefined = getTask(title)
        if (!editedTask) {
            alert('Erreur de sauvegarde : impossible de trouver la tâche à modifier');
            return;
        }

        let result: Task | undefined;
        let errorMessage = '';

        if (field === 'title') {
            if (!isTitleValid(editValue)) {
                errorMessage = `Le titre doit contenir au moins 3 caractères (actuellement: ${editValue.trim().length})`;
            } else {
                result = editTitle(editedTask, editValue);
            }
        } else if (field === 'deadline') {
            const newDeadline = editValue ? new Date(editValue) : undefined;
            if (!isDeadlineValid(newDeadline)) {
                errorMessage = `La date limite doit être aujourd'hui ou dans le futur (actuellement: ${newDeadline?.toLocaleDateString('fr-FR') || 'non définie'})`;
            } else {
                result = editDeadlineDate(editedTask, newDeadline);
            }
        }

        if (errorMessage) {
            alert(`Erreur de sauvegarde : ${errorMessage}`);
            return;
        }

        if (!result) {
            alert('Erreur de sauvegarde : une erreur inattendue s\'est produite');
            return;
        }

        setEditField(null);
        setEditValue("");
        onUpdate();
    }

    function handleStatusChange(newStatus: StateType) {
        const editedTask = getTask(task.title);
        if (!editedTask) {
            alert('Erreur de sauvegarde : impossible de trouver la tâche à modifier');
            return;
        }

        const result = editStatus(editedTask, newStatus);
        if (!result) {
            alert('Erreur de sauvegarde : impossible de changer le statut, vérifiez que la tâche est valide');
            return;
        }

        setShowStatusDropdown(false);
        onUpdate();
    }

    function handlePriorityChange(newPriority: PriorityType) {
        const editedTask = getTask(task.title);
        if (!editedTask) {
            alert('Erreur de sauvegarde : impossible de trouver la tâche à modifier');
            return;
        }

        const result = editPriority(editedTask, newPriority);
        if (!result) {
            alert('Erreur de sauvegarde : impossible de changer la priorité');
            return;
        }

        setShowPriorityDropdown(false);
        onUpdate();
    }

    function handleAddUser(user: import("../../Domain/User").User, e?: React.MouseEvent) {
        if (e) e.stopPropagation();
        const editedTask = getTask(task.title);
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
        onUpdate();
    }

    function handleRemoveUser(user: import("../../Domain/User").User) {
        const editedTask = getTask(task.title);
        if (!editedTask) {
            alert('Erreur de sauvegarde : impossible de trouver la tâche à modifier');
            return;
        }

        const result = removeAssignedUser(editedTask, user);
        if (!result) {
            alert('Erreur de sauvegarde : impossible de retirer l\'utilisateur');
            return;
        }

        onUpdate();
    }

    function handleRowClick() {
        console.log("test")
        window.location.href = `/tasks/${task.uuid}`;
    }

    const currentStatusConfig = StateConfig[task.state];
    const currentPriorityConfig = PriorityConfig[task.priority];

    return (
        <tr className="task-row" key={task.uuid} onClick={handleRowClick} style={{cursor: 'pointer'}}>
            <td>
                {editField === 'title' ? (
                    <div style={{display: 'flex', alignItems: 'center', gap: '8px'}} onClick={(e) => e.stopPropagation()}>
                        <input
                            type="text"
                            value={editValue}
                            onChange={e => setEditValue(e.target.value)}
                            className="edit-input"
                            style={{width: '100%'}}
                        />
                        <button className="icon-btn" onClick={(e) => handleSave(task.title, 'title', e)}
                                title="Sauvegarder">
                            <span style={{fontSize: '1em'}}>✔️</span>
                        </button>
                    </div>
                ) : (
                    <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                        <span style={{flex: 1}}>{task.title}</span>
                        <button className="icon-btn" onClick={(e) => { e.stopPropagation(); handleEdit('title', e); }} title="Modifier le titre">
                            <span style={{fontSize: '1em', opacity: 0.7}}>✏️</span>
                        </button>
                    </div>
                )}
            </td>
            <td>
                {editField === 'deadline' ? (
                    <div style={{display: 'flex', alignItems: 'center', gap: '8px'}} onClick={(e) => e.stopPropagation()}>
                        <input
                            type="date"
                            value={editValue}
                            onChange={e => setEditValue(e.target.value)}
                            className="edit-input"
                            style={{width: '120px'}}
                            min={new Date().toISOString().slice(0, 10)}
                        />
                        <button className="icon-btn" onClick={(e) => handleSave(task.title, 'deadline', e)}
                                title="Sauvegarder">
                            <span style={{fontSize: '1em'}}>✔️</span>
                        </button>
                    </div>
                ) : (
                    <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                        <span style={{flex: 1}}>{task.deadlineDate ? task.deadlineDate.toLocaleDateString('fr-FR', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                        }) : "—"}</span>
                        <button className="icon-btn" onClick={(e) => { e.stopPropagation(); handleEdit('deadline', e); }}
                                title="Modifier la date limite">
                            <span style={{fontSize: '1em', opacity: 0.7}}>✏️</span>
                        </button>
                    </div>
                )}
            </td>
            <td onClick={(e) => e.stopPropagation()}>
                <div className="priority-dropdown">
                    <button
                        ref={priorityBtnRef}
                        className={`priority-badge ${currentPriorityConfig.class}`}
                        onClick={() => setShowPriorityDropdown(!showPriorityDropdown)}
                        onBlur={() => setTimeout(() => setShowPriorityDropdown(false), 200)}
                        title="Changer la priorité"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '6px 12px',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            fontWeight: '500',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            minWidth: '100px',
                            justifyContent: 'center',
                            background: currentPriorityConfig.color + '20',
                            color: currentPriorityConfig.color,
                            borderWidth: '2px',
                            borderStyle: 'solid',
                            borderColor: currentPriorityConfig.color
                        }}
                    >
                        <span>{currentPriorityConfig.icon}</span>
                        <span>{currentPriorityConfig.label}</span>
                        <span style={{fontSize: '0.7em', opacity: 0.6}}>▼</span>
                    </button>
                    {showPriorityDropdown && ReactDOM.createPortal(
                        <div
                            className="status-options"
                            style={{
                                position: 'fixed',
                                top: dropdownPos.top,
                                left: dropdownPos.left,
                                zIndex: 9999,
                                minWidth: '160px',
                                background: '#fff',
                                boxShadow: '0 8px 24px rgba(44,62,80,0.18)',
                                borderRadius: '10px',
                                padding: '8px 0',
                                border: '1px solid #e0e0e0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '2px',
                                maxHeight: '180px',
                                overflowY: 'visible'
                            }}
                        >
                            {Object.values(PriorityType).map(priority => {
                                const config = PriorityConfig[priority];
                                return (
                                    <button
                                        key={priority}
                                        className="status-option"
                                        onClick={() => handlePriorityChange(priority)}
                                        style={{
                                            borderLeft: `4px solid ${config.color}`
                                        }}
                                    >
                                        <span>{config.icon}</span>
                                        <span>{config.label}</span>
                                    </button>
                                );
                            })}
                        </div>, document.body
                    )}
                </div>
            </td>
            <td onClick={(e) => e.stopPropagation()}>
                <div className="status-dropdown">
                    <button
                        ref={statusBtnRef}
                        className={`status-badge ${currentStatusConfig.class}`}
                        onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                        onBlur={() => setTimeout(() => setShowStatusDropdown(false), 200)}
                        title="Changer le statut"
                    >
                        <span>{currentStatusConfig.icon}</span>
                        <span>{currentStatusConfig.label}</span>
                        <span style={{fontSize: '0.7em', opacity: 0.6}}>▼</span>
                    </button>
                    {showStatusDropdown && ReactDOM.createPortal(
                        <div
                            className="status-options"
                            style={{
                                position: 'fixed',
                                top: statusDropdownPos.top,
                                left: statusDropdownPos.left,
                                zIndex: 9999,
                                minWidth: '160px',
                                background: '#fff',
                                boxShadow: '0 8px 24px rgba(44,62,80,0.18)',
                                borderRadius: '10px',
                                padding: '8px 0',
                                border: '1px solid #e0e0e0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '2px',
                                maxHeight: '180px',
                                overflowY: 'visible'
                            }}
                        >
                            {Object.values(StateType).map(status => {
                                const config = StateConfig[status];
                                return (
                                    <button
                                        key={status}
                                        className="status-option"
                                        onClick={() => handleStatusChange(status)}
                                    >
                                        <span>{config.icon}</span>
                                        <span>{config.label}</span>
                                    </button>
                                );
                            })}
                        </div>, document.body
                    )}
                </div>
            </td>

            <td onClick={(e) => e.stopPropagation()}>
                <div style={{display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', position: 'relative'}}>
                    {task.assignedUsers.length === 0 && <span style={{color: '#94a3b8', fontSize: '0.9em', fontStyle: 'italic'}}>Personne</span>}
                    {task.assignedUsers.slice(0,2).map(user => (
                        <div key={user.uuid} style={{
                            position: 'relative',
                            display: 'inline-block',
                            transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <span style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            borderRadius: '50%',
                                width: 32,
                                height: 32,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                                fontWeight: 700,
                            fontSize: 14,
                                color: '#fff',
                                border: '2px solid #fff',
                                boxShadow: '0 2px 6px rgba(102, 126, 234, 0.4)',
                                cursor: 'default'
                            }}
                            title={user.username}>
                            {user.username[0].toUpperCase()}
                            </span>
                            <button
                                style={{
                                    position: 'absolute',
                                    top: -4,
                                    right: -4,
                                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                    color: '#fff',
                                    border: '2px solid #fff',
                                    borderRadius: '50%',
                                    width: 18,
                                    height: 18,
                                    fontSize: 11,
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    lineHeight: '1',
                                    padding: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 2px 4px rgba(239, 68, 68, 0.5)',
                                    transition: 'transform 0.2s'
                                }}
                                title={`Retirer ${user.username}`}
                                onClick={e => { e.stopPropagation(); handleRemoveUser(user); }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >×</button>
                        </div>
                    ))}
                    {task.assignedUsers.length > 2 && (
                        <span style={{
                            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                            color: '#fff',
                            borderRadius: '50%',
                            width: 32,
                            height: 32,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: 13,
                            border: '2px solid #fff',
                            boxShadow: '0 2px 6px rgba(59, 130, 246, 0.4)',
                            cursor: 'help'
                        }}
                            title={task.assignedUsers.slice(2).map(u => u.username).join(', ')}
                        >+{task.assignedUsers.length - 2}</span>
                    )}
                    <button
                        ref={userSelectBtnRef}
                        data-user-select-btn
                        style={{
                            background: 'var(--color-primary)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            width: 28,
                            height: 28,
                            fontSize: 14,
                            fontWeight: 600,
                            cursor: 'pointer',
                            marginLeft: 4,
                            boxShadow: '0 2px 4px rgba(123, 104, 238, 0.2)',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 0
                        }}
                        title="Ajouter une personne"
                        onClick={e => { e.stopPropagation(); setShowUserSelect(!showUserSelect); }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.background = 'var(--color-primary-hover)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.background = 'var(--color-primary)';
                        }}
                    >
                        +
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
                            padding: '12px',
                            width: '260px',
                            animation: 'fadeIn 0.15s ease-out'
                        }}>
                            <div style={{
                                marginBottom: 10,
                                fontSize: '13px',
                                fontWeight: 600,
                                color: 'var(--text-primary)',
                                paddingLeft: '2px'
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
                                    padding: '8px 10px',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-sm)',
                                    fontSize: '13px',
                                    marginBottom: '8px',
                                    background: 'var(--bg-main)',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    transition: 'var(--transition-fast)'
                                }}
                                onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-primary)'}
                                onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                            />
                            <div style={{
                                maxHeight: '180px',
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
                                            gap: 8,
                                            padding: '8px',
                                            cursor: 'pointer',
                                            borderRadius: 'var(--radius-sm)',
                                            transition: 'var(--transition-fast)',
                                            marginBottom: '2px'
                                        }} 
                                        onClick={e => handleAddUser(user, e)}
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
                                            width: 30,
                                            height: 30,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 600,
                                            fontSize: 12,
                                            color: '#fff',
                                            flexShrink: 0
                                        }}>{user.username[0].toUpperCase()}</span>
                                        <div style={{flex: 1, minWidth: 0}}>
                                            <div style={{
                                                fontWeight: 500,
                                                fontSize: '13px',
                                                color: 'var(--text-primary)',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap'
                                            }}>{user.username}</div>
                                            <div style={{
                                                fontSize: '11px',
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
                                        fontSize: 12,
                                        textAlign: 'center',
                                        padding: '16px 8px',
                                        fontStyle: 'italic'
                                    }}>
                                        {searchUser ? 'Aucun résultat' : 'Tous assignés'}
                                    </div>
                                )}
                            </div>
                        </div>, document.body
                    )}
                </div>
            </td>
            <td style={{fontSize: '0.9em', color: '#666'}}>
                <div style={{display: 'flex', flexDirection: 'column', gap: '2px'}}>
                    <span>{task.updatedAt.toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                    })}</span>
                    <span style={{fontSize: '0.85em', opacity: 0.8}}>
                        {task.updatedAt.toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </span>
                </div>
            </td>
            <td style={{textAlign: 'center', width: '32px'}}>
                <button className="icon-btn delete" onClick={handleClickDelete} title="Supprimer">
                    <span style={{fontSize: '1em', opacity: 0.8}}>🗑️</span>
                </button>
            </td>
        </tr>
    );
}
