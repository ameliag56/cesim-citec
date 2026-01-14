import './DoctorDashboard.css';


export default function DoctorDashboard({ goToHome, goToBandejapaciente }) {
    return (
        <div className="doctor-dashboard">
            
            <header className="dashboard-header">
                <div className="header-content">
                    <h1>🏥 Panel de Administración Médica</h1>
                    
                </div>
            </header>

            
            <div className="stats-container">
                <div className="stat-card">
                    <div className="stat-icon">👥</div>
                    <div className="stat-info">
                        <h3>Pacientes</h3>
                        <span className="stat-number">124</span>
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">📅</div>
                    <div className="stat-info">
                        <h3>Citas Hoy</h3>
                        <span className="stat-number">8</span>
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">⚠️</div>
                    <div className="stat-info">
                        <h3>Urgencias</h3>
                        <span className="stat-number">3</span>
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">💊</div>
                    <div className="stat-info">
                        <h3>Recetas</h3>
                        <span className="stat-number">15</span>
                    </div>
                </div>
            </div>

            
            <div className="dashboard-content">
                <div className="content-grid">
                    
                    <section className="dashboard-section">
                        <h2>👥 Gestión de Pacientes</h2>
                        <div className="section-actions">
                            <button className="action-btn primary"
                             onClick={goToBandejapaciente}
                            >Ver Lista de Pacientes   
                            </button>
                            <button className="action-btn secondary">Historiales Médicos</button>
                        </div>
                    </section>
                    
                    
                    <section className="dashboard-section">
                        <h2>📅 Gestión de Citas</h2>
                        <div className="section-actions">
                            <button className="action-btn primary">Calendario de Citas</button>
                            <button className="action-btn secondary">Programar Nueva Cita</button>
                            <button className="action-btn secondary">Citas Pendientes</button>
                        </div>
                    </section>
                </div>
            </div>

            
            <footer className="dashboard-footer">
                <div className="quick-actions">
                    <button className="quick-btn warning"
                     onClick={goToHome}
                    >
                         🔒 Cerrar Sesión Admin</button>
                </div>
            </footer>
        </div>
    );
}