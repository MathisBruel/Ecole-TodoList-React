import {DOMaddTask} from '../Domain/Tasks';
import {DOMcreateTask, isValid, Task} from '../Domain/Task';
import {PriorityType} from '../Domain/PriorityType';

export function createTask(title: string, description?: string, deadlineDate?: Date, priority: PriorityType = PriorityType.MEDIUM): Task | undefined {
    if (!isValid(title, description, deadlineDate)) return undefined;
    const task: Task = DOMcreateTask(title, description, deadlineDate, priority);
    DOMaddTask(task);
    return task;
}
