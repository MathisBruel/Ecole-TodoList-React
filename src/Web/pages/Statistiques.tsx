import React, { lazy, Suspense, useEffect, useState } from "react";
import { Statistique } from "../../Domain/Statistique";
import { LocalStorageRepo } from "../../Infra/LocalStorageRepo";
import { Task } from "../../Domain/Task";
import "./styles/Statistiques.css";

const StatistiquesList = lazy(() => import("../components/StatistiquesList"));

const StatistiquesPage: React.FC = () => {
    const [stats, setStats] = useState<Statistique | null>(null);

    useEffect(() => {
        const repo = new LocalStorageRepo();
        const tasks: Task[] = repo.getAll();
        setStats(new Statistique(tasks));
    }, []);

    if (!stats) return (
        <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '24px',
            minHeight: '100vh'
        }}>
            <div style={{textAlign: 'center', padding: '2rem', fontSize: '1.2rem', color: '#666'}}>
                Chargement des statistiques...
            </div>
        </div>
    );

    return (
        <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '24px',
            minHeight: '100vh'
        }}>
            <div style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px 32px',
                marginBottom: '24px',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--border-light)',
                animation: 'fadeInUp 0.3s ease-out'
            }}>
                <h1 style={{
                    margin: 0,
                    background: 'var(--gradient-primary)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontSize: '32px',
                    fontWeight: '700'
                }}>
                    📊 Tableau de bord des statistiques
                </h1>
                <p style={{
                    margin: '6px 0 0 0',
                    color: 'var(--text-secondary)',
                    fontSize: '15px'
                }}>
                    Visualisez vos performances et votre productivité
                </p>
            </div>

            <Suspense fallback={<div style={{textAlign: 'center', padding: '2rem', fontSize: '1.2rem', color: '#666'}}>Chargement des graphiques...</div>}>
                <StatistiquesList
                    totalTasks={stats.totalTasks}
                    completedTasks={stats.completedTasks}
                    inProgressTasks={stats.inProgressTasks}
                    todoTasks={stats.todoTasks}
                    completionRate={stats.completionRate}
                    urgentTasks={stats.urgentTasks}
                    overdueTasks={stats.overdueTasks}
                    dueTodayTasks={stats.dueTodayTasks}
                    tasksCompletedThisWeek={stats.tasksCompletedThisWeek}
                    productivityScore={stats.productivityScore}
                />
            </Suspense>
        </div>
    );
};

export default StatistiquesPage;
