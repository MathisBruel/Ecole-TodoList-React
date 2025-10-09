import {Task} from "../../Domain/Task";

export function TaskInfosComponents({task}: {task: Task | undefined}) {

    return (
        <div style={{maxWidth: '1200px', margin: '0 auto', padding: '32px 24px'}}>
            <h1>Informations de la tâche</h1>
            {task ? (
                <div style={{marginTop: '24px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px'}}>
                    <h2>{task.title}</h2>
                    <p><strong>Description:</strong> {task.description || 'Aucune description'}</p>
                    <p><strong>Date limite:</strong> {task.deadlineDate ? task.deadlineDate.toLocaleDateString() : 'Aucune date limite'}</p>
                    <p><strong>Priorité:</strong> {task.priority}</p>
                    <p><strong>Statut:</strong> {task.state}</p>
                    <p><strong>Créée le:</strong> {task.createdAt.toLocaleString()}</p>
                    <p><strong>Dernière mise à jour:</strong> {task.updatedAt.toLocaleString()}</p>
                    <p><strong>UUID:</strong> {task.uuid}</p>
                </div>
            ) : (
                <p>Tâche non trouvée.</p>
            )}
        </div>
    );
}