import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import {ShowTodos} from "../components/ShowTodos";
import {getTasks} from "../../Domain/Tasks";
import {removeTask} from "../../App/RemoveTask";
import {logout} from "../../App/Logout";

export function Home() {
    const [tasks, setTasks] = useState(getTasks());
    const navigate = useNavigate();

    // Rafraîchit la liste des tâches depuis le domaine
    const refreshTasks = () => {
        setTasks(getTasks());
    };

    // Callback métier pour la suppression
    const handleDelete = (title: string) => {
        removeTask(title);
        refreshTasks();
    };

    // Callback métier pour la mise à jour
    const handleUpdate = () => {
        refreshTasks();
    };

    // Gestion de la déconnexion
    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{maxWidth: '1200px', margin: '0 auto', padding: '32px 24px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
                <h1>Ma Todo List</h1>
                <div style={{display: 'flex', gap: '12px'}}>
                    <button
                        onClick={() => navigate('/tasks/new')}
                        style={{
                            padding: '10px 20px',
                            background: '#2563eb',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '500',
                            transition: 'background 0.2s'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#1d4ed8'}
                        onMouseOut={(e) => e.currentTarget.style.background = '#2563eb'}
                    >
                        Créer une tâche
                    </button>
                    <button
                        onClick={handleLogout}
                        style={{
                            padding: '10px 20px',
                            background: '#dc2626',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '500',
                            transition: 'background 0.2s'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#b91c1c'}
                        onMouseOut={(e) => e.currentTarget.style.background = '#dc2626'}
                    >
                        Se déconnecter
                    </button>
                </div>
            </div>
            <ShowTodos tasks={tasks} onDelete={handleDelete} onUpdate={handleUpdate}/>
        </div>
    );
}