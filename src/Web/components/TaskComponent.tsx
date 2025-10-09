import {Task} from "../../Domain/Task";
import {StateType, StateConfig} from "../../Domain/StateType";
import {PriorityType, PriorityConfig} from "../../Domain/PriorityType";
import React, {useState} from "react";
import {editDeadlineDate, editDescription, editTitle, editStatus, editPriority} from "../../App/EditTask";
import {getTask} from "../../Domain/Tasks";
import {isTitleValid, isDescriptionValid, isDeadlineValid} from "../../Domain/Task";

export function TaskComponent({task, onDelete, onUpdate}: {
    task: Task,
    onDelete: (title: string) => void,
    onUpdate: () => void
}) {
    const [localState, setLocalState] = useState<StateType>(task.state);
    const [localPriority, setLocalPriority] = useState<PriorityType>(task.priority);
    const [editField, setEditField] = useState<null | 'title' | 'description' | 'deadline'>(null);
    const [editValue, setEditValue] = useState<string>("");
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [showPriorityDropdown, setShowPriorityDropdown] = useState(false);

    function handleClickDelete(e: React.MouseEvent<HTMLButtonElement>) {
        e.preventDefault();
        e.stopPropagation();
        onDelete(task.title);
    }

    function handleEdit(field: 'title' | 'description' | 'deadline', e?: React.MouseEvent) {
        if (e) e.stopPropagation();
        setEditField(field);
        if (field === 'deadline') {
            setEditValue(task.deadlineDate ? task.deadlineDate.toISOString().slice(0, 10) : "");
        } else {
            setEditValue((task as any)[field] ?? "");
        }
    }

    function handleSave(title: string, field: 'title' | 'description' | 'deadline', e?: React.MouseEvent) {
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
        } else if (field === 'description') {
            if (!isDescriptionValid(editValue)) {
                errorMessage = `La description doit contenir au moins 3 caractères (actuellement: ${editValue?.trim().length || 0})`;
            } else {
                result = editDescription(editedTask, editValue);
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

        onUpdate();
        setLocalState(newStatus);
        setShowStatusDropdown(false);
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

        onUpdate();
        setLocalPriority(newPriority);
        setShowPriorityDropdown(false);
    }

    function handleRowClick() {
        console.log("test")
        window.location.href = `/tasks/${task.uuid}`;
    }

    const currentStatusConfig = StateConfig[localState];
    const currentPriorityConfig = PriorityConfig[localPriority];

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
                {editField === 'description' ? (
                    <div style={{display: 'flex', alignItems: 'center', gap: '8px'}} onClick={(e) => e.stopPropagation()}>
                        <textarea
                            value={editValue}
                            onChange={e => setEditValue(e.target.value)}
                            className="edit-input"
                            style={{resize: 'vertical', minHeight: '24px', width: '100%'}}
                        />
                        <button className="icon-btn" onClick={(e) => handleSave(task.title, 'description', e)}
                                title="Sauvegarder">
                            <span style={{fontSize: '1em'}}>✔️</span>
                        </button>
                    </div>
                ) : (
                    <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                        <span style={{flex: 1}}>{task.description}</span>
                        <button className="icon-btn" onClick={(e) => { e.stopPropagation(); handleEdit('description', e); }}
                                title="Modifier la description">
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
                    {showPriorityDropdown && (
                        <div className="status-options">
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
                        </div>
                    )}
                </div>
            </td>
            <td onClick={(e) => e.stopPropagation()}>
                <div className="status-dropdown">
                    <button
                        className={`status-badge ${currentStatusConfig.class}`}
                        onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                        onBlur={() => setTimeout(() => setShowStatusDropdown(false), 200)}
                        title="Changer le statut"
                    >
                        <span>{currentStatusConfig.icon}</span>
                        <span>{currentStatusConfig.label}</span>
                        <span style={{fontSize: '0.7em', opacity: 0.6}}>▼</span>
                    </button>
                    {showStatusDropdown && (
                        <div className="status-options">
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
                        </div>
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
