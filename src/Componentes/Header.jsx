import React from 'react';

const PaginaPrincipalMedicina = ({ onHomeClick}) => {
  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>⚕️</span>
            <span style={styles.logoText}>MediCare</span>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main style={styles.mainContent}>
        <section style={styles.heroSection}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>
              Aplicación Médica <span style={styles.highlight}>Especializada</span>
            </h1>
            <p style={styles.heroSubtitle}>
              Cuidamos de tu salud con la más alta tecnología y profesionales cualificados
            </p>
            
            <div style={styles.featuresGrid}>
              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>🏥</div>
                <h3 style={styles.featureTitle}>Atención 24/7</h3>
                <p style={styles.featureText}>Servicio médico disponible las 24 horas del día</p>
              </div>
              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>👨‍⚕️</div>
                <h3 style={styles.featureTitle}>Especialistas</h3>
                <p style={styles.featureText}>Médicos especializados en todas las áreas</p>
              </div>
            </div>
            
            <button 
              onClick={onHomeClick}
              style={styles.authButton}
            >
              <span style={styles.buttonIcon}>🔐</span>
              Autenticarse
            </button>
          </div>
          
          <div style={styles.heroImage}>
            <div style={styles.medicalIllustration}>
              <div style={{...styles.icon, ...styles.stethoscope}}>🩺</div>
              <div style={{...styles.icon, ...styles.medicalSymbol}}>⚕️</div>
              <div style={{...styles.icon, ...styles.heartBeat}}>💓</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};


const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    padding: '1rem 2rem',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    position: 'fixed',
    width: '100%',
    top: 0,
    zIndex: 1000,
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#2c5530',
  },
  logoIcon: {
    fontSize: '2rem',
  },
  logoText: {
    fontSize: '1.5rem',
  },
  mainContent: {
    marginTop: '80px',
    minHeight: 'calc(100vh - 160px)',
  },
  heroSection: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'center',
    padding: '4rem 2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  heroContent: {
    textAlign: 'left',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '1rem',
    lineHeight: '1.2',
  },
  highlight: {
    color: '#2c5530',
    background: 'linear-gradient(45deg, #2c5530, #4a7c59)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    color: '#4a5568',
    marginBottom: '3rem',
    lineHeight: '1.6',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  featureCard: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  featureIcon: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  featureTitle: {
    color: '#2c5530',
    marginBottom: '0.5rem',
    fontSize: '1.1rem',
  },
  featureText: {
    color: '#718096',
    fontSize: '0.9rem',
  },
  authButton: {
    background: 'linear-gradient(45deg, #2c5530, #4a7c59)',
    color: 'white',
    border: 'none',
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(44, 85, 48, 0.3)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    margin: '0 auto',
  },
  heroImage: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  medicalIllustration: {
    position: 'relative',
    width: '300px',
    height: '300px',
    background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  },
  icon: {
    position: 'absolute',
    fontSize: '4rem',
    animation: 'float 3s ease-in-out infinite',
  },
  stethoscope: {
    top: '20%',
    left: '20%',
    animationDelay: '0s',
  },
  medicalSymbol: {
    top: '50%',
    right: '20%',
    animationDelay: '1s',
  },
  heartBeat: {
    bottom: '20%',
    left: '50%',
    transform: 'translateX(-50%)',
    animationDelay: '2s',
  },
};

export default PaginaPrincipalMedicina;