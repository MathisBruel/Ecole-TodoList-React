import {getTask} from "./Tasks";
import {StateType} from "./StateType";
import {User} from "./User";
import {PriorityType} from "./PriorityType";

export interface Task {
    uuid: string;
    title: string;
    state: StateType;
    description?: string;
    startingDate?: Date;
    deadlineDate?: Date;
    createdAt: Date;
    updatedAt: Date;
    createdAtBy?: User;
    assignedUsers: User[];
    priority: PriorityType;
}


export function isValid(title: string, description?: string, deadlineDate?: Date): boolean {
    if (!isTitleValid(title)) return false;
    if (!isDescriptionValid(description)) return false;
    if (!isDeadlineValid(deadlineDate)) return false;
    return !getTask(title);
}

export function isTitleValid(title: string): boolean {
    return title.trim().length >= 3;
}

export function isDescriptionValid(description?: string): boolean {
    if (!description || description.trim().length === 0) return true;
    return description.trim().length >= 3;
}

export function isDeadlineValid(deadlineDate?: Date): boolean {
    if (!deadlineDate) return true;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadline = new Date(deadlineDate);
    deadline.setHours(0, 0, 0, 0);
    return deadline >= today;
}

export function DOMcreateTask(title: string, description?: string, deadlineDate?: Date, priority: PriorityType = PriorityType.MEDIUM): Task {

    return {
        uuid: crypto.randomUUID(),
        title,
        state: StateType.TODO,
        description,
        startingDate: new Date(),
        deadlineDate,
        createdAt: new Date(),
        updatedAt: new Date(),
        priority,
        assignedUsers: [],
    };
}

export function getValidationError(title: string, description?: string, deadlineDate?: Date): string | null {
    if (!isTitleValid(title)) {
        return `Le titre doit contenir au moins 3 caractères (actuellement: ${title.trim().length})`;
    }
    if (!isDescriptionValid(description)) {
        return `La description doit contenir au moins 3 caractères (actuellement: ${description?.trim().length || 0})`;
    }
    if (!isDeadlineValid(deadlineDate)) {
        return `La date limite doit être dans le futur (actuellement: ${deadlineDate?.toLocaleDateString('fr-FR') || 'non définie'})`;
    }
    if (getTask(title)) {
        return `Une tâche avec le titre "${title}" existe déjà`;
    }
    return null; // Aucune erreur
}
