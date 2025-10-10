import {Task} from '../Domain/Task';
import { users } from '../Domain/Users';

export interface ITaskRepo {
    save(task: Task): void;

    getAll(): Task[];

    remove(id: string): void;
}

export class LocalStorageRepo implements ITaskRepo {
    save(task: Task): void {
        const toSave = {
            ...task,
            assignedUsers: task.assignedUsers ? task.assignedUsers.map(u => ({ 
                uuid: u.uuid, 
                username: u.username,
                email: u.email 
            })) : []
        };
        console.log('💾 Sauvegarde tâche:', task.title, '- Utilisateurs:', toSave.assignedUsers.length);
        localStorage.setItem(task.uuid, JSON.stringify(toSave));
    }

    getAll(): Task[] {
        const tasks: Task[] = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!key) continue;
            try {
                const item = localStorage.getItem(key);
                if (!item) continue;
                const parsed = JSON.parse(item);
                if (parsed && parsed.uuid) {
                    parsed.state = parsed.state as import('../Domain/StateType').StateType;
                    if (parsed.deadlineDate) parsed.deadlineDate = new Date(parsed.deadlineDate);
                    parsed.createdAt = new Date(parsed.createdAt);
                    parsed.updatedAt = new Date(parsed.updatedAt);
                    if (parsed.assignedUsers && Array.isArray(parsed.assignedUsers)) {
                        parsed.assignedUsers = parsed.assignedUsers
                            .map((u: {uuid: string; username: string; email?: string}) => {
                                let foundUser = users.find(user => user.uuid === u.uuid);
                                if (!foundUser && u.username) {
                                    foundUser = users.find(user => user.username === u.username);
                                    if (foundUser) {
                                        console.log('🔄 Utilisateur retrouvé par username:', u.username, '(ancien UUID:', u.uuid, '→ nouveau:', foundUser.uuid, ')');
                                    }
                                }
                                return foundUser;
                            })
                            .filter((u: import('../Domain/User').User | undefined): u is import('../Domain/User').User => u !== undefined);
                        console.log('📖 Récupération tâche:', parsed.title, '- Utilisateurs:', parsed.assignedUsers.length);
                    } else {
                        parsed.assignedUsers = [];
                    }
                    tasks.push(parsed as Task);
                }
            } catch (e) {
                continue;
            }
        }
        return tasks;
    }

    remove(uuid: string): void {
        localStorage.removeItem(uuid);
    }
}
