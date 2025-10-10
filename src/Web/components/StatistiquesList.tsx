import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    RadialBarChart,
    RadialBar
} from "recharts";

export interface StatistiquesProps {
    totalTasks: number;
    completedTasks: number;
    inProgressTasks: number;
    todoTasks: number;
    completionRate: number;
    urgentTasks: number;
    overdueTasks: number;
    dueTodayTasks: number;
    tasksCompletedThisWeek: number;
    productivityScore: number;
}

const COLORS = {
    completed: '#10b981',
    inProgress: '#3b82f6',
    todo: '#f59e0b',
    urgent: '#ef4444',
    overdue: '#dc2626',
    dueToday: '#8b5cf6'
};

const StatistiquesList: React.FC<StatistiquesProps> = (props) => {
    const statusData = [
        { name: 'Terminées', value: props.completedTasks, color: COLORS.completed },
        { name: 'En cours', value: props.inProgressTasks, color: COLORS.inProgress },
        { name: 'À faire', value: props.todoTasks, color: COLORS.todo }
    ];

    const priorityData = [
        { name: 'Urgentes', count: props.urgentTasks },
        { name: 'En retard', count: props.overdueTasks },
        { name: 'Aujourd\'hui', count: props.dueTodayTasks }
    ];

    const productivityData = [
        {
            name: 'Productivité',
            value: props.productivityScore,
            fill: props.productivityScore >= 75 ? COLORS.completed :
                  props.productivityScore >= 50 ? COLORS.inProgress :
                  props.productivityScore >= 25 ? COLORS.todo : COLORS.urgent
        }
    ];

    const weeklyData = [
        { name: 'Cette semaine', terminées: props.tasksCompletedThisWeek }
    ];

    return (
        <div className="stats-dashboard">
            <div className="stats-grid">
                <div className="stat-card stat-card-primary">
                    <div className="stat-icon">📊</div>
                    <div className="stat-content">
                        <div className="stat-value">{props.totalTasks}</div>
                        <div className="stat-label">Total des tâches</div>
                    </div>
                </div>

                <div className="stat-card stat-card-success">
                    <div className="stat-icon">✅</div>
                    <div className="stat-content">
                        <div className="stat-value">{props.completedTasks}</div>
                        <div className="stat-label">Tâches terminées</div>
                    </div>
                </div>

                <div className="stat-card stat-card-warning">
                    <div className="stat-icon">⏰</div>
                    <div className="stat-content">
                        <div className="stat-value">{props.urgentTasks}</div>
                        <div className="stat-label">Tâches urgentes</div>
                    </div>
                </div>

                <div className="stat-card stat-card-danger">
                    <div className="stat-icon">🔥</div>
                    <div className="stat-content">
                        <div className="stat-value">{props.overdueTasks}</div>
                        <div className="stat-label">En retard</div>
                    </div>
                </div>
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3 className="chart-title">Répartition des tâches par statut</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={statusData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }: any) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {statusData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3 className="chart-title">Tâches prioritaires</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={priorityData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                            <XAxis dataKey="name" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e0e0e0',
                                    borderRadius: '8px'
                                }}
                            />
                            <Bar dataKey="count" fill={COLORS.inProgress} radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3 className="chart-title">Score de productivité</h3>
                    <div className="productivity-score">
                        <ResponsiveContainer width="100%" height={250}>
                            <RadialBarChart
                                cx="50%"
                                cy="50%"
                                innerRadius="60%"
                                outerRadius="100%"
                                data={productivityData}
                                startAngle={180}
                                endAngle={0}
                            >
                                <RadialBar
                                    background
                                    dataKey="value"
                                    cornerRadius={10}
                                />
                            </RadialBarChart>
                        </ResponsiveContainer>
                        <div className="productivity-value">
                            <div className="score-number">{props.productivityScore}</div>
                            <div className="score-label">/100</div>
                        </div>
                    </div>
                </div>

                <div className="chart-card">
                    <h3 className="chart-title">Taux de complétion</h3>
                    <div className="completion-chart">
                        <div className="progress-ring">
                            <svg width="200" height="200">
                                <circle
                                    cx="100"
                                    cy="100"
                                    r="80"
                                    fill="none"
                                    stroke="#e0e0e0"
                                    strokeWidth="20"
                                />
                                <circle
                                    cx="100"
                                    cy="100"
                                    r="80"
                                    fill="none"
                                    stroke={COLORS.completed}
                                    strokeWidth="20"
                                    strokeDasharray={`${props.completionRate * 5.03} ${502.4 - props.completionRate * 5.03}`}
                                    strokeLinecap="round"
                                    transform="rotate(-90 100 100)"
                                />
                            </svg>
                            <div className="progress-text">
                                <span className="progress-percentage">{props.completionRate.toFixed(1)}%</span>
                                <span className="progress-label">Complété</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="stats-summary">
                <div className="summary-card">
                    <div className="summary-icon">📅</div>
                    <div className="summary-content">
                        <div className="summary-label">Tâches à rendre aujourd'hui</div>
                        <div className="summary-value">{props.dueTodayTasks}</div>
                    </div>
                </div>
                <div className="summary-card">
                    <div className="summary-icon">🗓️</div>
                    <div className="summary-content">
                        <div className="summary-label">Terminées cette semaine</div>
                        <div className="summary-value">{props.tasksCompletedThisWeek}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatistiquesList;
