import React, {useState} from 'react';
import {StateType} from '../../Domain/StateType';
import {PriorityType} from '../../Domain/PriorityType';

export interface FilterOptions {
    showOnlyMyTasks: boolean;
    states: StateType[];
    priorities: PriorityType[];
    sortBy: 'createdAt' | 'deadlineDate' | 'priority' | 'title' | 'updatedAt';
    sortOrder: 'asc' | 'desc';
}

interface TaskFiltersProps {
    filters: FilterOptions;
    onFiltersChange: (filters: FilterOptions) => void;
}

export function TaskFilters({ filters, onFiltersChange }: TaskFiltersProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleState = (state: StateType) => {
        const newStates = filters.states.includes(state)
            ? filters.states.filter(s => s !== state)
            : [...filters.states, state];
        onFiltersChange({ ...filters, states: newStates });
    };

    const togglePriority = (priority: PriorityType) => {
        const newPriorities = filters.priorities.includes(priority)
            ? filters.priorities.filter(p => p !== priority)
            : [...filters.priorities, priority];
        onFiltersChange({ ...filters, priorities: newPriorities });
    };

    const toggleMyTasks = () => {
        onFiltersChange({ ...filters, showOnlyMyTasks: !filters.showOnlyMyTasks });
    };

    const resetFilters = () => {
        onFiltersChange({
            showOnlyMyTasks: false,
            states: Object.values(StateType),
            priorities: Object.values(PriorityType),
            sortBy: 'createdAt',
            sortOrder: 'desc'
        });
    };

    const hasActiveFilters = !filters.showOnlyMyTasks && 
        filters.states.length === Object.values(StateType).length && 
        filters.priorities.length === Object.values(PriorityType).length &&
        filters.sortBy === 'createdAt' &&
        filters.sortOrder === 'desc';

    return (
        <div style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px',
            marginBottom: '24px',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-light)',
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: isExpanded ? '20px' : '0'
            }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        style={{
                            padding: '10px 20px',
                            background: isExpanded ? 'var(--gradient-primary)' : 'var(--bg-secondary)',
                            color: isExpanded ? 'white' : 'var(--text-primary)',
                            border: 'none',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            transition: 'all 0.2s ease',
                            fontFamily: 'Poppins, sans-serif'
                        }}
                    >
                        <span style={{ fontSize: '16px' }}>{isExpanded ? '▲' : '▼'}</span>
                        Filtres & Tri
                    </button>

                    <button
                        onClick={toggleMyTasks}
                        style={{
                            padding: '10px 20px',
                            background: filters.showOnlyMyTasks ? 'var(--gradient-primary)' : 'var(--bg-secondary)',
                            color: filters.showOnlyMyTasks ? 'white' : 'var(--text-primary)',
                            border: 'none',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            transition: 'all 0.2s ease',
                            fontFamily: 'Poppins, sans-serif'
                        }}
                    >
                        <span style={{ fontSize: '16px' }}>{filters.showOnlyMyTasks ? '✓' : '○'}</span>
                        Mes tâches uniquement
                    </button>

                    {!hasActiveFilters && (
                        <button
                            onClick={resetFilters}
                            style={{
                                padding: '10px 20px',
                                background: 'transparent',
                                color: 'var(--text-secondary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                fontWeight: '500',
                                fontSize: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.2s ease',
                                fontFamily: 'Poppins, sans-serif'
                            }}
                        >
                            🔄 Réinitialiser
                        </button>
                    )}
                </div>
            </div>

            {isExpanded && (
                <div style={{
                    display: 'grid',
                    gap: '20px',
                    animation: 'fadeInUp 0.3s ease-out'
                }}>
                    <div>
                        <label style={{
                            display: 'block',
                            marginBottom: '10px',
                            fontWeight: '600',
                            color: 'var(--text-primary)',
                            fontSize: '14px'
                        }}>
                            Statut
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            {Object.values(StateType).map(state => (
                                <button
                                    key={state}
                                    onClick={() => toggleState(state)}
                                    style={{
                                        padding: '8px 16px',
                                        background: filters.states.includes(state) 
                                            ? 'var(--gradient-primary)' 
                                            : 'var(--bg-secondary)',
                                        color: filters.states.includes(state) 
                                            ? 'white' 
                                            : 'var(--text-secondary)',
                                        border: 'none',
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer',
                                        fontSize: '13px',
                                        fontWeight: '500',
                                        transition: 'all 0.2s ease',
                                        fontFamily: 'Poppins, sans-serif'
                                    }}
                                >
                                    {state}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label style={{
                            display: 'block',
                            marginBottom: '10px',
                            fontWeight: '600',
                            color: 'var(--text-primary)',
                            fontSize: '14px'
                        }}>
                            Priorité
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            {Object.values(PriorityType).map(priority => (
                                <button
                                    key={priority}
                                    onClick={() => togglePriority(priority)}
                                    style={{
                                        padding: '8px 16px',
                                        background: filters.priorities.includes(priority) 
                                            ? 'var(--gradient-primary)' 
                                            : 'var(--bg-secondary)',
                                        color: filters.priorities.includes(priority) 
                                            ? 'white' 
                                            : 'var(--text-secondary)',
                                        border: 'none',
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer',
                                        fontSize: '13px',
                                        fontWeight: '500',
                                        transition: 'all 0.2s ease',
                                        fontFamily: 'Poppins, sans-serif'
                                    }}
                                >
                                    {priority}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: '10px',
                                fontWeight: '600',
                                color: 'var(--text-primary)',
                                fontSize: '14px'
                            }}>
                                Trier par
                            </label>
                            <select
                                value={filters.sortBy}
                                onChange={(e) => onFiltersChange({ 
                                    ...filters, 
                                    sortBy: e.target.value as FilterOptions['sortBy']
                                })}
                                style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    background: 'var(--bg-secondary)',
                                    color: 'var(--text-primary)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    fontFamily: 'Poppins, sans-serif'
                                }}
                            >
                                <option value="createdAt">Date de création</option>
                                <option value="updatedAt">Dernière mise à jour</option>
                                <option value="deadlineDate">Date limite</option>
                                <option value="priority">Priorité</option>
                                <option value="title">Titre</option>
                            </select>
                        </div>

                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: '10px',
                                fontWeight: '600',
                                color: 'var(--text-primary)',
                                fontSize: '14px'
                            }}>
                                Ordre
                            </label>
                            <select
                                value={filters.sortOrder}
                                onChange={(e) => onFiltersChange({ 
                                    ...filters, 
                                    sortOrder: e.target.value as 'asc' | 'desc'
                                })}
                                style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    background: 'var(--bg-secondary)',
                                    color: 'var(--text-primary)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    fontFamily: 'Poppins, sans-serif'
                                }}
                            >
                                <option value="desc">
                                    {filters.sortBy === 'title' ? 'Z → A' : 'Plus récent → Plus ancien'}
                                </option>
                                <option value="asc">
                                    {filters.sortBy === 'title' ? 'A → Z' : 'Plus ancien → Plus récent'}
                                </option>
                            </select>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

