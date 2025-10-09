import React from "react";
import {TaskComponent} from "./TaskComponent";
import {Task} from "../../Domain/Task";

export function ShowTodos({tasks, onDelete, onUpdate}: {
    tasks: Task[],
    onDelete: (title: string) => void,
    onUpdate: () => void
}) {
    return (
        <div className="table-container">
            <h2 style={{marginBottom: '18px'}}>Liste des Todos</h2>
            <table>
                <thead>
                <tr>
                    <th>Titre</th>
                    <th>Description</th>
                    <th>Date limite</th>
                    <th>Priorité</th>
                    <th>Status</th>
                    <th>Dernière mise à jour</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {tasks.map(task => (
                    <TaskComponent key={task.uuid} task={task} onDelete={onDelete} onUpdate={onUpdate}/>
                ))}
                </tbody>
            </table>
        </div>
    );
}