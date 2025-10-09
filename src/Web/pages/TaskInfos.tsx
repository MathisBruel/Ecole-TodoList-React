import React from "react";
import { useParams } from "react-router-dom";
import {getTask, getTaskByUUID} from "../../Domain/Tasks";
import {TaskInfosComponents} from "../components/TaskInfosComponents";

export function TaskInfos () {
    const { id } = useParams<{ id: string }>();

    const task = id ? getTaskByUUID(id.toString()) : undefined;

    if (!task) {
        window.history.replaceState({}, '', '/');
        window.location.reload();
    }

    return (
        <TaskInfosComponents task={task} />
    )

}