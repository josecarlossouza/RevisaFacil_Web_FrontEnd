// src/components/Dashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { getDashboardData, sincronizarRevisoes } from '../../services/api';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import './Dashboard.css';

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard({ refreshTrigger }) {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sincronizando, setSincronizando] = useState(false);

    useEffect(() => {
        carregarDashboard();
    }, [refreshTrigger]);

    const carregarDashboard = async () => {
        try {
            setLoading(true);
            const response = await getDashboardData();
            setDashboardData(response.data);
        } catch (error) {
            console.error('Erro ao carregar dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSincronizar = async () => {
        setSincronizando(true);
        try {
            await sincronizarRevisoes();
            await carregarDashboard();
            alert('Calendário sincronizado com sucesso!');
        } catch (error) {
            alert('Erro ao sincronizar: ' + error.message);
        } finally {
            setSincronizando(false);
        }
    };

    if (loading) return <div className="loading">Carregando...</div>;

    const pieData = {
        labels: dashboardData?.assuntosPorDisciplina?.map(d => d.disciplinaNome) || [],
        datasets: [
            {
                data: dashboardData?.assuntosPorDisciplina?.map(d => d.quantidade) || [],
                backgroundColor: [
                    '#1a472a', '#2d6a4f', '#40916c', '#52b788', '#74c69d',
                    '#95d5b2', '#b7e4c7', '#d8f3dc', '#f0fdf4'
                ],
                borderWidth: 1,
            },
        ],
    };

    const pieOptions = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'right',
                labels: { font: { size: 11 } }
            },
            tooltip: {
                callbacks: {
                    label: (context) => {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        const total = dashboardData?.totalAssuntos || 0;
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                        return `${label}: ${value} (${percentage}%)`;
                    }
                }
            }
        }
    };

    return (
        <div className="dashboard">
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📚</div>
                    <div className="stat-info">
                        <div className="stat-value">{dashboardData?.totalDisciplinas || 0}</div>
                        <div className="stat-label">Disciplinas</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">📖</div>
                    <div className="stat-info">
                        <div className="stat-value">{dashboardData?.totalAssuntos || 0}</div>
                        <div className="stat-label">Assuntos</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">🔄</div>
                    <div className="stat-info">
                        <div className="stat-value">{dashboardData?.revisoesHoje || 0}</div>
                        <div className="stat-label">Revisões Hoje</div>
                    </div>
                </div>
            </div>

            <div className="dashboard-row">
                <div className="card chart-card">
                    <div className="card-title">Assuntos por Disciplina</div>
                    <div className="chart-container">
                        {dashboardData?.assuntosPorDisciplina?.length > 0 ? (
                            <Pie data={pieData} options={pieOptions} />
                        ) : (
                            <p>Nenhum dado disponível</p>
                        )}
                    </div>
                </div>

                <div className="card revisoes-card">
                    <div className="card-title">Próximas Revisões</div>
                    <div className="revisoes-list">
                        {dashboardData?.proximasRevisoes?.length > 0 ? (
                            dashboardData.proximasRevisoes.map((rev, idx) => (
                                <div key={idx} className="revisao-item">
                                    <div className="revisao-data">
                                        {new Date(rev.data).toLocaleDateString('pt-BR')}
                                    </div>
                                    <div className="revisao-conteudo">{rev.conteudo}</div>
                                </div>
                            ))
                        ) : (
                            <p>Nenhuma revisão programada</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="action-buttons">
                <button 
                    className="btn btn-primary" 
                    onClick={handleSincronizar}
                    disabled={sincronizando}
                >
                    {sincronizando ? 'Sincronizando...' : '🔄 Sincronizar Calendário'}
                </button>
            </div>
        </div>
    );
}

export default Dashboard;