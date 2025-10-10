import React, {useState} from 'react';
import {isTitleValid, isDescriptionValid, isDeadlineValid} from "../../Domain/Task";
import {PriorityType, PriorityConfig} from "../../Domain/PriorityType";

export function CreationForms({onCreate}: {
    onCreate: (title: string, description?: string, deadlineDate?: Date, priority?: PriorityType) => void
}) {
    const [errors, setErrors] = useState<{
        title?: string;
        description?: string;
        deadline?: string;
    }>({});

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const title = (form.elements.namedItem('title') as HTMLInputElement)?.value;
        const descriptionRaw = (form.elements.namedItem('description') as HTMLTextAreaElement)?.value;
        const descriptionToSend = descriptionRaw === "" ? undefined : descriptionRaw;
        const deadlineRaw = (form.elements.namedItem('deadline') as HTMLInputElement)?.valueAsDate;
        const deadlineToSend = deadlineRaw === null ? undefined : deadlineRaw;
        const priority = (form.elements.namedItem('priority') as HTMLSelectElement)?.value as PriorityType;

        const newErrors: typeof errors = {};

        if (!isTitleValid(title)) {
            newErrors.title = `Le titre doit contenir au moins 3 caractères (actuellement: ${title.trim().length})`;
        }

        if (!isDescriptionValid(descriptionToSend)) {
            newErrors.description = `La description doit contenir au moins 3 caractères (actuellement: ${descriptionRaw?.trim().length || 0})`;
        }

        if (!isDeadlineValid(deadlineToSend)) {
            newErrors.deadline = `La date limite doit être dans le futur (actuellement: ${deadlineToSend?.toLocaleDateString('fr-FR') || 'non définie'})`;
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            onCreate(title, descriptionToSend, deadlineToSend, priority);
            form.reset();
            form.querySelector<HTMLInputElement>('input[name="deadline"]')!.value = new Date().toISOString().split('T')[0];
        }
    }

    return (
        <div className="creation-forms">
            <div style={{marginBottom: '24px'}}>
                <h2 style={{
                    fontSize: '26px',
                    marginBottom: '8px',
                    background: 'var(--gradient-primary)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                }}>
                    ✨ Créer une nouvelle tâche
                </h2>
                <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '15px',
                    margin: 0
                }}>
                    Ajoutez tous les détails pour rester organisé
                </p>
            </div>

            <form className="create-form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label htmlFor="title" style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--text-primary)',
                        marginBottom: '6px',
                        display: 'block'
                    }}>
                        Titre <span style={{color: 'var(--color-error)'}}>*</span>
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        required
                        placeholder="Ex: Finir le projet React"
                        style={{
                            borderColor: errors.title ? 'var(--color-error)' : undefined,
                            borderWidth: errors.title ? '2px' : undefined
                        }}
                    />
                    {errors.title && (
                        <div style={{
                            color: 'var(--color-error)',
                            fontSize: '12px',
                            marginTop: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            animation: 'slideIn 0.3s ease-out'
                        }}>
                            <span>⚠️</span> {errors.title}
                        </div>
                    )}
                </div>

                <div className="form-field">
                    <label htmlFor="description" style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--text-primary)',
                        marginBottom: '6px',
                        display: 'block'
                    }}>
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        placeholder="Décrivez la tâche en détail..."
                        style={{
                            borderColor: errors.description ? 'var(--color-error)' : undefined,
                            borderWidth: errors.description ? '2px' : undefined
                        }}
                    />
                    {errors.description && (
                        <div style={{
                            color: 'var(--color-error)',
                            fontSize: '12px',
                            marginTop: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            animation: 'slideIn 0.3s ease-out'
                        }}>
                            <span>⚠️</span> {errors.description}
                        </div>
                    )}
                </div>

                <div className="form-field">
                    <label htmlFor="deadline" style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--text-primary)',
                        marginBottom: '6px',
                        display: 'block'
                    }}>
                        Date limite
                    </label>
                    <input
                        type="date"
                        id="deadline"
                        name="deadline"
                        min={new Date().toISOString().split('T')[0]}
                        defaultValue={new Date().toISOString().split('T')[0]}
                        style={{
                            borderColor: errors.deadline ? 'var(--color-error)' : undefined,
                            borderWidth: errors.deadline ? '2px' : undefined
                        }}
                    />
                    {errors.deadline && (
                        <div style={{
                            color: 'var(--color-error)',
                            fontSize: '12px',
                            marginTop: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            animation: 'slideIn 0.3s ease-out'
                        }}>
                            <span>⚠️</span> {errors.deadline}
                        </div>
                    )}
                </div>

                <div className="form-field">
                    <label htmlFor="priority" style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--text-primary)',
                        marginBottom: '6px',
                        display: 'block'
                    }}>
                        Priorité
                    </label>
                    <select
                        id="priority"
                        name="priority"
                        defaultValue={PriorityType.MEDIUM}
                        className="edit-input"
                        style={{
                            padding: '12px 14px',
                            height: '44px'
                        }}
                    >
                        {Object.values(PriorityType).map((priority) => (
                            <option key={priority} value={priority}>
                                {PriorityConfig[priority].icon} {PriorityConfig[priority].label}
                            </option>
                        ))}
                    </select>
                </div>

                <button type="submit" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '15px'
                }}>
                    <span style={{fontSize: '18px'}}>+</span>
                    Créer la tâche
                </button>
            </form>
        </div>
    );
}
