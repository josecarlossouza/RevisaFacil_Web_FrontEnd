// src/App.js
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import AssuntosList from './components/Assuntos/AssuntosList';
import DisciplinasList from './components/Disciplinas/DisciplinasList';
import CalendarioView from './components/Calendario/CalendarioView';
import Estatisticas from './components/Estatisticas/Estatisticas';
import './App.css';

function App() {
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const refreshData = () => setRefreshTrigger(prev => prev + 1);

    const renderPage = () => {
        switch(currentPage) {
            case 'dashboard':
                return <Dashboard refreshTrigger={refreshTrigger} />;
            case 'assuntos':
                return <AssuntosList refreshData={refreshData} />;
            case 'disciplinas':
                return <DisciplinasList refreshData={refreshData} />;
            case 'calendario':
                return <CalendarioView />;
            case 'estatisticas':
                return <Estatisticas />;
            default:
                return <Dashboard refreshTrigger={refreshTrigger} />;
        }
    };

    return (
        <div className="app">
            <Sidebar onNavigate={setCurrentPage} currentPage={currentPage} />
            <main className="main-content">
                <header className="main-header">
                    <h1>RevisaFácil - Gerenciador de Estudos</h1>
                    <span className="version">v1.3.2</span>
                </header>
                <div className="page-container">
                    {renderPage()}
                </div>
            </main>
        </div>
    );
}

export default App;