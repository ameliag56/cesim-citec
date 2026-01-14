import './Home.css';

export default function Home({ onLoginClick, onRegisterClick, onAdminClick }) {
    return (
        <div className="home-container">
            {}
            <div className="floating-element">💊</div>
            <div className="floating-element">❤️</div>
            <div className="floating-element">🩺</div>
            <div className="floating-element">🌡️</div>
            <div className="floating-element">💉</div>
            <div className="floating-element">🦠</div>
            
            <div className="home-content">
                <div className="medical-icon">🏥</div>
                <h1>Sistema de Gestión de Salud Personal</h1>
                <p>Accede a tu cuenta o regístrate para gestionar servicios de tu salud o la de tu familia de manera eficiente y segura</p>
                
                <div className="buttons-container">
                    <button 
                        className="home-button login-btn" 
                        onClick={onLoginClick}
                    >
                        Iniciar Sesión
                    </button>
                    
                    <button 
                        className="home-button register-btn" 
                        onClick={onRegisterClick}
                    >
                        Registrarse
                    </button>
                </div>
            </div>

            {/* Botón de administrador en posición fija abajo a la izquierda */}
            <button 
                className="home-button admin-btn fixed-admin-btn" 
                onClick={onAdminClick}
            >
                Ejecutar como Administrador
            </button>
        </div>
        
    );
}