import { Task } from "./Task";
import { StateType } from "./StateType";
import { PriorityType } from "./PriorityType";

export class Statistique {
    // Statistiques générales
    totalTasks: number;
    completedTasks: number;
    inProgressTasks: number;
    todoTasks: number;

    // Taux de complétion
    completionRate: number; // Pourcentage de tâches terminées

    // Statistiques par priorité
    urgentTasks: number;

    // Statistiques temporelles
    overdueTasks: number; // Tâches en retard
    dueTodayTasks: number; // Tâches dues aujourd'hui

    // Statistiques de performance
    tasksCompletedThisWeek: number;

    // Score de productivité
    productivityScore: number; // Score de productivité (0-100)

    constructor(tasks: Task[]) {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 7);

        // Initialisation des statistiques générales
        this.totalTasks = tasks.length;
        this.completedTasks = tasks.filter(t => t.state === StateType.DONE).length;
        this.inProgressTasks = tasks.filter(t => t.state === StateType.IN_PROGRESS).length;
        this.todoTasks = tasks.filter(t => t.state === StateType.TODO).length;

        // Taux de complétion
        const activeTasks = this.totalTasks - tasks.filter(t => t.state === StateType.ARCHIVED).length;
        this.completionRate = activeTasks > 0 ? (this.completedTasks / activeTasks) * 100 : 0;

        // Statistiques par priorité
        this.urgentTasks = tasks.filter(t => t.priority === PriorityType.URGENT && t.state !== StateType.DONE && t.state !== StateType.ARCHIVED).length;

        // Statistiques temporelles
        this.overdueTasks = tasks.filter(t =>
            t.deadlineDate &&
            new Date(t.deadlineDate) < today &&
            t.state !== StateType.DONE &&
            t.state !== StateType.ARCHIVED
        ).length;

        this.dueTodayTasks = tasks.filter(t => {
            if (!t.deadlineDate || t.state === StateType.DONE || t.state === StateType.ARCHIVED) return false;
            const deadline = new Date(t.deadlineDate);
            return deadline.toDateString() === today.toDateString();
        }).length;

        // Statistiques de performance
        this.tasksCompletedThisWeek = tasks.filter(t => {
            if (t.state !== StateType.DONE) return false;
            const updated = new Date(t.updatedAt);
            return updated >= startOfWeek && updated < endOfWeek;
        }).length;

        // Score de productivité
        let score = 0;
        score += this.completionRate * 0.4;
        if (this.totalTasks > 0) {
            score += (this.tasksCompletedThisWeek / Math.max(this.totalTasks, 10)) * 100 * 0.2;
            const overdueRate = this.overdueTasks / this.totalTasks;
            score += (1 - overdueRate) * 20;
        }
        const progressRate = activeTasks > 0 ? (this.inProgressTasks / activeTasks) * 100 : 0;
        score += progressRate * 0.2;
        this.productivityScore = Math.min(Math.round(score), 100);
    }
}