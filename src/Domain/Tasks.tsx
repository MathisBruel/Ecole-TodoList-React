import {Task} from "./Task";
import {LocalStorageRepo} from "../Infra/LocalStorageRepo";
import {StateType} from "./StateType";
import {PriorityType} from "./PriorityType";
import {users} from "./Users";

export class Tasks extends Array<Task> {
    constructor() {
        super();
        
        const savedTasks = new LocalStorageRepo().getAll();
        
        if (savedTasks.length > 0) {
            console.log('📦 Chargement des tâches existantes:', savedTasks.length);
            savedTasks.forEach(task => this.push(task));
        }
        
        console.log('🔍 Vérification des tâches par défaut...');
        this.ensureDefaultTasks();
    }
    
    private ensureDefaultTasks() {
        const defaultTasksData = [
            {
                title: "Apprendre React",
                state: StateType.IN_PROGRESS,
                description: "Comprendre les concepts de base de React : composants, props, state et hooks",
                startingDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(),
                assignedUsers: [users[0], users[2]],
                priority: PriorityType.HIGH
            },
            {
                title: "Configurer le projet",
                state: StateType.DONE,
                description: "Installation de Node.js, npm, et création du projet avec Create React App",
                startingDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[0]],
                priority: PriorityType.HIGH
            },
            {
                title: "Implémenter le DDD",
                state: StateType.TODO,
                description: "Structurer le projet selon les principes du Domain-Driven Design",
                deadlineDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[0], users[1], users[3]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Design de l'interface",
                state: StateType.IN_PROGRESS,
                description: "Créer une interface moderne et intuitive avec des animations fluides",
                startingDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(),
                assignedUsers: [users[2], users[4]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Tests unitaires",
                state: StateType.TODO,
                description: "Écrire des tests pour assurer la qualité du code",
                deadlineDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                assignedUsers: [],
                priority: PriorityType.LOW
            },
            {
                title: "Documentation API",
                state: StateType.TODO,
                description: "Documenter toutes les fonctions et composants du projet",
                createdAt: new Date(),
                updatedAt: new Date(),
                assignedUsers: [users[1]],
                priority: PriorityType.LOW
            },
            {
                title: "Optimiser les performances",
                state: StateType.IN_PROGRESS,
                description: "Analyser et améliorer les performances de l'application",
                startingDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(),
                assignedUsers: [users[3], users[5]],
                priority: PriorityType.HIGH
            },
            {
                title: "Intégration continue",
                state: StateType.DONE,
                description: "Mettre en place CI/CD avec GitHub Actions",
                startingDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[0], users[6]],
                priority: PriorityType.HIGH
            },
            {
                title: "Gestion des erreurs",
                state: StateType.TODO,
                description: "Implémenter un système de gestion d'erreurs global",
                deadlineDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[4]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Authentification JWT",
                state: StateType.DONE,
                description: "Sécuriser l'API avec des tokens JWT",
                startingDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[1]],
                priority: PriorityType.HIGH
            },
            {
                title: "Responsive design",
                state: StateType.IN_PROGRESS,
                description: "Adapter l'interface pour mobile et tablette",
                startingDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(),
                assignedUsers: [users[2], users[7]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Base de données MongoDB",
                state: StateType.TODO,
                description: "Migration du localStorage vers MongoDB",
                deadlineDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[0], users[1]],
                priority: PriorityType.LOW
            },
            {
                title: "Notifications push",
                state: StateType.TODO,
                description: "Implémenter les notifications pour les deadlines",
                deadlineDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
                createdAt: new Date(),
                updatedAt: new Date(),
                assignedUsers: [users[5]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Mode sombre",
                state: StateType.DONE,
                description: "Ajouter un thème sombre à l'application",
                startingDate: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[2]],
                priority: PriorityType.LOW
            },
            {
                title: "Export PDF",
                state: StateType.TODO,
                description: "Permettre l'export des tâches en PDF",
                deadlineDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[8]],
                priority: PriorityType.LOW
            },
            {
                title: "Recherche avancée",
                state: StateType.IN_PROGRESS,
                description: "Implémenter une barre de recherche avec filtres",
                startingDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(),
                assignedUsers: [users[3], users[9]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Drag & Drop",
                state: StateType.TODO,
                description: "Ajouter la fonctionnalité de glisser-déposer pour réorganiser",
                deadlineDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[4], users[10]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Graphiques statistiques",
                state: StateType.IN_PROGRESS,
                description: "Créer des graphiques pour visualiser la productivité",
                startingDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(),
                assignedUsers: [users[6], users[11]],
                priority: PriorityType.HIGH
            },
            {
                title: "Gestion des pièces jointes",
                state: StateType.TODO,
                description: "Permettre d'ajouter des fichiers aux tâches",
                deadlineDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000),
                createdAt: new Date(),
                updatedAt: new Date(),
                assignedUsers: [users[7]],
                priority: PriorityType.LOW
            },
            {
                title: "Système de tags",
                state: StateType.TODO,
                description: "Ajouter des tags pour catégoriser les tâches",
                deadlineDate: new Date(Date.now() + 22 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[8], users[12]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Commentaires",
                state: StateType.IN_PROGRESS,
                description: "Permettre aux utilisateurs de commenter les tâches",
                startingDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(),
                assignedUsers: [users[9], users[13]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Historique des modifications",
                state: StateType.TODO,
                description: "Tracer l'historique de toutes les modifications",
                deadlineDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[10]],
                priority: PriorityType.LOW
            },
            {
                title: "API REST complète",
                state: StateType.DONE,
                description: "Développer une API REST avec toutes les opérations CRUD",
                startingDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[0], users[11]],
                priority: PriorityType.HIGH
            },
            {
                title: "Internationalisation (i18n)",
                state: StateType.TODO,
                description: "Supporter plusieurs langues (FR, EN, ES)",
                deadlineDate: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[12], users[14]],
                priority: PriorityType.LOW
            },
            {
                title: "Raccourcis clavier",
                state: StateType.TODO,
                description: "Implémenter des raccourcis pour améliorer la productivité",
                deadlineDate: new Date(Date.now() + 16 * 24 * 60 * 60 * 1000),
                createdAt: new Date(),
                updatedAt: new Date(),
                assignedUsers: [users[13]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Sauvegarde automatique",
                state: StateType.DONE,
                description: "Sauvegarder automatiquement les modifications",
                startingDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[3]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Templates de tâches",
                state: StateType.TODO,
                description: "Créer des modèles réutilisables de tâches",
                deadlineDate: new Date(Date.now() + 32 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[14], users[15]],
                priority: PriorityType.LOW
            },
            {
                title: "Calendrier intégré",
                state: StateType.IN_PROGRESS,
                description: "Vue calendrier pour visualiser les deadlines",
                startingDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() + 13 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(),
                assignedUsers: [users[15], users[16]],
                priority: PriorityType.HIGH
            },
            {
                title: "Rappels par email",
                state: StateType.TODO,
                description: "Envoyer des emails pour les tâches urgentes",
                deadlineDate: new Date(Date.now() + 24 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                assignedUsers: [users[16], users[17]],
                priority: PriorityType.MEDIUM
            },
            {
                title: "Tableau Kanban",
                state: StateType.IN_PROGRESS,
                description: "Vue Kanban avec colonnes TODO, IN PROGRESS, DONE",
                startingDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                deadlineDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                updatedAt: new Date(),
                assignedUsers: [users[2], users[17], users[18]],
                priority: PriorityType.HIGH
            }
        ];
        
        const repo = new LocalStorageRepo();
        let addedCount = 0;
        
        defaultTasksData.forEach(taskData => {
            const exists = this.some(t => t.title === taskData.title);
            if (!exists) {
                const newTask = {
                    uuid: crypto.randomUUID(),
                    ...taskData
                };
                this.push(newTask);
                repo.save(newTask);
                addedCount++;
            }
        });
        
        if (addedCount > 0) {
            console.log(`✅ ${addedCount} tâche(s) par défaut ajoutée(s)`);
        } else {
            console.log('✓ Toutes les tâches par défaut existent déjà');
        }
    }
}

export let tasks = new Tasks();
export default tasks;

const localStorageRepo = new LocalStorageRepo();

function refreshTasks() {
    tasks.length = 0;
    const loadedTasks = localStorageRepo.getAll();
    loadedTasks.forEach(task => tasks.push(task));
    console.log('🔄 Tâches rechargées:', tasks.length);
}


export function getTask(title: string): Task | undefined {
    refreshTasks();
    return tasks.find(task => task.title === title);
}

export function getTaskByUUID(uuid: string): Task | undefined {
    refreshTasks();
    return tasks.find(task => task.uuid === uuid);
}

export function getTasks(): Array<Task> {
    refreshTasks();
    return [...tasks].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
}

export function DOMaddTask(task: Task) {
    tasks.push(task);
    localStorageRepo.save(task);
}

export function DOMremoveTask(task: Task) {
    tasks.splice(tasks.indexOf(task), 1);
    localStorageRepo.remove(task.uuid);
}

export function DOMupdateTask(task: Task) {
    console.log('🔄 Mise à jour de la tâche:', task.title, 'UUID:', task.uuid);
    refreshTasks();
    const index = tasks.findIndex(t => t.uuid === task.uuid);
    if (index !== -1) {
        console.log('✅ Tâche trouvée à l\'index', index, '- Sauvegarde en cours...');
        tasks[index] = task;
        localStorageRepo.save(task);
    } else {
        console.error('❌ Tâche non trouvée dans le tableau tasks. UUID:', task.uuid);
        console.log('📋 Tâches disponibles:', tasks.map(t => ({ uuid: t.uuid, title: t.title })));
    }
}