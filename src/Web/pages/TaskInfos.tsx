import React, {useState, useEffect, lazy, Suspense} from "react";
import { useParams } from "react-router-dom";
import {getTaskByUUID} from "../../Domain/Tasks";

const TaskInfosComponents = lazy(() => import("../components/TaskInfosComponents").then(module => ({ default: module.TaskInfosComponents })));

export function TaskInfos () {
    const { id } = useParams<{ id: string }>();
    const [task, setTask] = useState(() => id ? getTaskByUUID(id.toString()) : undefined);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        if (id) {
            const updatedTask = getTaskByUUID(id.toString());
            setTask(updatedTask);
        }
    }, [id, refreshKey]);

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    if (!task) {
        window.history.replaceState({}, '', '/');
        window.location.reload();
        return null;
    }

    return (
        <Suspense fallback={<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '1.2rem', color: '#666'}}>Chargement des détails...</div>}>
            <TaskInfosComponents task={task} onUpdate={handleRefresh} />
        </Suspense>
    )

}