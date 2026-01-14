import './App.css';
import { useState } from 'react';
import Login from './Componentes/IniciarSesion';
import Register from './Componentes/Register';
import Home from './Componentes/Home';
import Profile from './Componentes/Profile';
import HealthProfile from './Componentes/HealthProfile';
import Header from './Componentes/Header';
import DoctorDashboard from './Componentes/DoctorDashboard'; 
import Bandejapacientes from './Componentes/Bandejapacientes';

function App() {
  const [currentView, setCurrentView] = useState('Header'); 

  const renderView = () => {
    switch (currentView) {
      case 'Header':
        return (
          <Header
            onHomeClick={() => setCurrentView('home')}
          />
        );
      case 'home':
        return (
          <Home 
            onLoginClick={() => setCurrentView('login')}
            onRegisterClick={() => setCurrentView('register')}
            onAdminClick={() => setCurrentView('doctorDashboard')}
          />
        );
      case 'login':
        return (
          <Login 
            goToRegister={() => setCurrentView('register')}
            goToHome={() => setCurrentView('home')} 
            goToProfile={() => setCurrentView('Profile')}
          />
        );
      case 'Profile':
        return (
          <Profile 
            goToHome={() => setCurrentView('home')} 
            goToHealthProfile={() => setCurrentView('HealthProfile')}
          />
        );
      case 'register':
        return (
          <Register 
            goToIniciarSesion={() => setCurrentView('login')}
            goToHome={() => setCurrentView('home')} 
            goToProfile={() => setCurrentView('Profile')}
          />
        );
      case 'HealthProfile': 
        return (
          <HealthProfile 
            goToHome={() => setCurrentView('home')}
            goToProfile={() => setCurrentView('Profile')}
          />
        );
      case 'doctorDashboard': 
        return (
          <DoctorDashboard 
            goToHome={() => setCurrentView('home')}
            goToBandejapaciente={() => setCurrentView('bandejapacientes')}
          />
        );
      case 'bandejapacientes': 
        return (
          <Bandejapacientes 
            goToHome={() => setCurrentView('home')}
            goToDashboard={() => setCurrentView('doctorDashboard')}
          />
        );
      default:
        return (
          <Home 
            onLoginClick={() => setCurrentView('login')}
            onRegisterClick={() => setCurrentView('register')}
            onAdminClick={() => setCurrentView('doctorDashboard')}
          />
        );
    }
  };

  return (
    <div className="App">
      {renderView()}
    </div>
  );
}

export default App;