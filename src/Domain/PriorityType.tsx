export enum PriorityType {
    LOW = "Basse",
    MEDIUM = "Moyenne",
    HIGH = "Haute",
    URGENT = "Urgente"
}

// Configuration visuelle pour chaque priorité
export const PriorityConfig = {
    [PriorityType.LOW]: {
        icon: '🟢',
        class: 'priority-low',
        label: 'Basse',
        color: '#10b981'
    },
    [PriorityType.MEDIUM]: {
        icon: '🟡',
        class: 'priority-medium',
        label: 'Moyenne',
        color: '#f59e0b'
    },
    [PriorityType.HIGH]: {
        icon: '🟠',
        class: 'priority-high',
        label: 'Haute',
        color: '#f97316'
    },
    [PriorityType.URGENT]: {
        icon: '🔴',
        class: 'priority-urgent',
        label: 'Urgente',
        color: '#ef4444'
    }
} as const;

