import React, {useState, useMemo, useEffect, lazy, Suspense} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {ShowTodos} from "../components/ShowTodos";
import {getTasks} from "../../Domain/Tasks";
import {removeTask} from "../../App/RemoveTask";
import {logout} from "../../App/Logout";
import {FilterOptions} from "../components/TaskFilters";
import {StateType} from "../../Domain/StateType";
import {PriorityType} from "../../Domain/PriorityType";
import {Task} from "../../Domain/Task";
import {Pagination} from "../components/Pagination";

const TaskFilters = lazy(() => import("../components/TaskFilters").then(module => ({ default: module.TaskFilters })));

export function Home() {
    const [tasks, setTasks] = useState(getTasks());
    const [refreshKey, setRefreshKey] = useState(0);
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [filters, setFilters] = useState<FilterOptions>({
        showOnlyMyTasks: false,
        states: Object.values(StateType),
        priorities: Object.values(PriorityType),
        sortBy: 'createdAt',
        sortOrder: 'desc'
    });

    const ITEMS_PER_PAGE = 10;
    const currentPage = parseInt(searchParams.get('page') || '1', 10);

    useEffect(() => {
        if (currentPage < 1) {
            setSearchParams({ page: '1' });
        }
    }, [currentPage, setSearchParams]);

    const refreshTasks = () => {
        const newTasks = getTasks();
        console.log('🔄 Refresh Home - Nouvelles tâches:', newTasks.length);
        setTasks(newTasks);
        setRefreshKey(prev => prev + 1);
    };

    const handleDelete = (title: string) => {
        removeTask(title);
        refreshTasks();
    };

    const handleUpdate = () => {
        refreshTasks();
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getCurrentUserId = (): string | null => {
        const userTokenStr = localStorage.getItem('userToken');
        if (!userTokenStr) return null;
        try {
            const userToken = JSON.parse(userTokenStr);
            return userToken.userId;
        } catch {
            return null;
        }
    };

    const filteredAndSortedTasks = useMemo(() => {
        let result = [...tasks];

        if (filters.showOnlyMyTasks) {
            const currentUserId = getCurrentUserId();
            if (currentUserId) {
                result = result.filter(task => 
                    task.assignedUsers.some(user => user.uuid === currentUserId)
                );
            }
        }

        result = result.filter(task => 
            filters.states.includes(task.state) && 
            filters.priorities.includes(task.priority)
        );

        result.sort((a, b) => {
            let comparison = 0;

            switch (filters.sortBy) {
                case 'title':
                    comparison = a.title.localeCompare(b.title);
                    break;
                case 'createdAt':
                    comparison = a.createdAt.getTime() - b.createdAt.getTime();
                    break;
                case 'updatedAt':
                    comparison = a.updatedAt.getTime() - b.updatedAt.getTime();
                    break;
                case 'deadlineDate':
                    const aDeadline = a.deadlineDate?.getTime() || 0;
                    const bDeadline = b.deadlineDate?.getTime() || 0;
                    comparison = aDeadline - bDeadline;
                    break;
                case 'priority':
                    const priorityOrder = {
                        [PriorityType.LOW]: 1,
                        [PriorityType.MEDIUM]: 2,
                        [PriorityType.HIGH]: 3,
                        [PriorityType.URGENT]: 4
                    };
                    comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
                    break;
            }

            return filters.sortOrder === 'desc' ? -comparison : comparison;
        });

        return result;
    }, [tasks, filters]);

    const totalPages = Math.ceil(filteredAndSortedTasks.length / ITEMS_PER_PAGE);
    
    const paginatedTasks = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return filteredAndSortedTasks.slice(startIndex, endIndex);
    }, [filteredAndSortedTasks, currentPage]);

    const handlePageChange = (page: number) => {
        setSearchParams({ page: page.toString() });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setSearchParams({ page: totalPages.toString() });
        }
    }, [currentPage, totalPages, setSearchParams]);

    return (
        <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '24px',
            minHeight: '100vh'
        }}>
            {/* Header moderne style ClickUp */}
            <div style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px 32px',
                marginBottom: '24px',
                boxShadow: 'var(--shadow-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid var(--border-light)',
                animation: 'fadeInUp 0.3s ease-out'
            }}>
                <div>
                    <h1 style={{
                        margin: 0,
                        background: 'var(--gradient-primary)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontSize: '32px',
                        fontWeight: '700'
                    }}>
                        ✨ Ma Todo List
                    </h1>
                    <p style={{
                        margin: '6px 0 0 0',
                        color: 'var(--text-secondary)',
                        fontSize: '15px'
                    }}>
                        Organisez votre productivité avec style
                    </p>
                </div>
                <div style={{display: 'flex', gap: '12px', alignItems: 'center'}}>
                    <button
                        onClick={() => navigate('/tasks/new')}
                        className="btn-primary"
                        style={{
                            padding: '12px 24px',
                            fontSize: '15px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <span style={{fontSize: '18px'}}>+</span>
                        Nouvelle tâche
                    </button>
                    <button
                        onClick={handleLogout}
                        style={{
                            padding: '12px 24px',
                            background: 'transparent',
                            color: 'var(--text-secondary)',
                            border: '2px solid var(--border-color)',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            fontWeight: '500',
                            fontSize: '14px',
                            transition: 'var(--transition-normal)',
                            fontFamily: 'Poppins, sans-serif'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--color-error)';
                            e.currentTarget.style.color = 'var(--color-error)';
                            e.currentTarget.style.background = 'rgba(255, 71, 87, 0.05)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-color)';
                            e.currentTarget.style.color = 'var(--text-secondary)';
                            e.currentTarget.style.background = 'transparent';
                        }}
                    >
                        Déconnexion
                    </button>
                </div>
            </div>

            <Suspense fallback={<div style={{padding: '1rem', textAlign: 'center', color: '#666'}}>Chargement des filtres...</div>}>
                <TaskFilters filters={filters} onFiltersChange={setFilters} />
            </Suspense>

            <div style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                padding: '16px 20px',
                marginBottom: '16px',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--border-light)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{
                    fontSize: '14px',
                    color: 'var(--text-secondary)',
                    fontWeight: '500'
                }}>
                    {filteredAndSortedTasks.length === 0 ? (
                        'Aucune tâche trouvée'
                    ) : (
                        <>
                            Affichage de {((currentPage - 1) * ITEMS_PER_PAGE) + 1} à {Math.min(currentPage * ITEMS_PER_PAGE, filteredAndSortedTasks.length)} sur {filteredAndSortedTasks.length} tâche{filteredAndSortedTasks.length > 1 ? 's' : ''}
                        </>
                    )}
                </div>
            </div>

            <ShowTodos tasks={paginatedTasks} onDelete={handleDelete} onUpdate={handleUpdate} refreshKey={refreshKey}/>

            <Pagination 
                currentPage={currentPage} 
                totalPages={totalPages} 
                onPageChange={handlePageChange}
            />
        </div>
    );
}