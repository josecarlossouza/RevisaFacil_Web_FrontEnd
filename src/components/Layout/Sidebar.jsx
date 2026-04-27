// src/components/Layout/Sidebar.jsx
import React from 'react';

function Sidebar({ onNavigate, currentPage }) {
    const menuItems = [
        { id: 'dashboard', icon: '📊', label: 'Dashboard' },
        { id: 'assuntos', icon: '📋', label: 'Meus Assuntos' },
        { id: 'disciplinas', icon: '📚', label: 'Disciplinas' },
        { id: 'calendario', icon: '📅', label: 'Calendário' },
        { id: 'estatisticas', icon: '📈', label: 'Estatísticas' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h2>📖 RevisaFácil</h2>
                <p>Seu Gerenciador de Estudos</p>
            </div>
            <nav className="sidebar-nav">
                {menuItems.map(item => (
                    <div
                        key={item.id}
                        className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                        onClick={() => onNavigate(item.id)}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </div>
                ))}
            </nav>
            <div className="sidebar-footer">
                <p>Versão 1.3.2</p>
                <p>© 2024 RevisaFácil</p>
            </div>
        </aside>
    );
}

export default Sidebar;