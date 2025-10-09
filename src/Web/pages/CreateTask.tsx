import {CreationForms} from "../components/CreationForms";
import React from "react";
import {PriorityType} from "../../Domain/PriorityType";
import {createTask} from "../../App/CreateTask";
import {getTasks} from "../../Domain/Tasks";

export function CreateTask() {
    const handleCreate = (title: string, description?: string, deadlineDate?: Date, priority?: PriorityType) => {
        createTask(title, description, deadlineDate, priority);
        window.location.href = '/';
    };


    return (
        <CreationForms onCreate={handleCreate}/>

    )
}