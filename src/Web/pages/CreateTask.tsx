import React, { lazy, Suspense } from "react";
import {PriorityType} from "../../Domain/PriorityType";
import {createTask} from "../../App/CreateTask";
import {useNavigate} from "react-router-dom";

const CreationForms = lazy(() => import("../components/CreationForms").then(module => ({ default: module.CreationForms })));

export function CreateTask() {
    const navigate = useNavigate();

    const handleCreate = (title: string, description?: string, deadlineDate?: Date, priority?: PriorityType) => {
        createTask(title, description, deadlineDate, priority);
        navigate('/');
    };


    return (
        <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '24px',
            minHeight: '100vh'
        }}>
            <Suspense fallback={<div style={{textAlign: 'center', padding: '2rem', fontSize: '1.2rem', color: '#666'}}>Chargement du formulaire...</div>}>
                <CreationForms onCreate={handleCreate}/>
            </Suspense>
        </div>
    );
}