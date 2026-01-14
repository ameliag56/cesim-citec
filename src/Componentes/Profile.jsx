import { useState, useEffect } from 'react';
import './Profile.css';

export default function Profile({ userData, goToHome, goToHealthProfile}) {
    const [profileData, setProfileData] = useState({
        peso: '',
        altura: '',
        edad: '',
        tipoSangre: '',
        alergias: '',
        condicionesMedicas: '',
        sintomasMedicos: '',
        padecimientos: '',
        telefono: '',
        direccion: ''
    });

    const [isEditing, setIsEditing] = useState(false);

     const handleHealthProfile = () => {
        console.log('Registrarse clickeado');
        goToHealthProfile();
    }

    // Cargar datos del usuario al montar el componente
    useEffect(() => {
        // Aquí podrías cargar datos desde localStorage o una API
        const savedData = localStorage.getItem('profileData');
        if (savedData) {
            setProfileData(JSON.parse(savedData));
        }
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSave = () => {
        // Guardar en localStorage (en una app real, aquí harías una llamada a la API)
        localStorage.setItem('profileData', JSON.stringify(profileData));
        setIsEditing(false);
        alert('Datos guardados exitosamente');
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        // Recargar los datos guardados
        const savedData = localStorage.getItem('profileData');
        if (savedData) {
            setProfileData(JSON.parse(savedData));
        }
        setIsEditing(false);
    };

     const handleSolicitarDiagnostico = () => {
        alert('Su diagnostico ha sido enviado. Recibira una notificacion cuando tenga un plan de accion')
     }

    return (
        <div className="profile-container">
            <div className="profile-header">
                <h1>Bienvenido Adriel</h1>
                <button className="logout-btn" onClick={goToHome}>
                    Cerrar Sesión
                </button>
            </div>

            <div className="profile-content">
                <div className="user-info-card">
                    <div className="user-avatar">
                        {userData?.nombre?.charAt(0) || 'U'}
                    </div>
                    <h2>{userData?.nombre || 'Usuario'} {userData?.apellido || ''}</h2>
                    <p className="user-email">{userData?.email || 'usuario@ejemplo.com'}</p>
                </div>

                <div className="profile-form">
                    <div className="form-section">
                        <h3>Información Personal</h3>
                        
                        <div className="form-row">
                            <div className="input-group">
                                <label>Peso (kg)</label>
                                <input
                                    type="number"
                                    name="peso"
                                    value={profileData.peso}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Ej: 70"
                                />
                            </div>
                            
                            <div className="input-group">
                                <label>Altura (cm)</label>
                                <input
                                    type="number"
                                    name="altura"
                                    value={profileData.altura}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Ej: 175"
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="input-group">
                                <label>Edad</label>
                                <input
                                    type="number"
                                    name="edad"
                                    value={profileData.edad}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Ej: 30"
                                />
                            </div>
                            
                            <div className="input-group">
                                <label>Tipo de Sangre</label>
                                <select
                                    name="tipoSangre"
                                    value={profileData.tipoSangre}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                >
                                    <option value="">Seleccionar</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Historial Médico</h3>
                        
                        <div className="form-row-full">
                            <div className="input-group full-width">
                                <label>Síntomas Médicos</label>
                                <textarea
                                    name="sintomasMedicos"
                                    value={profileData.sintomasMedicos}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Describa los síntomas que experimenta actualmente..."
                                    rows="3"
                                />
                            </div>
                        </div>

                        <div className="form-row-full">
                            <div className="input-group full-width">
                                <label>Padecimientos</label>
                                <textarea
                                    name="padecimientos"
                                    value={profileData.padecimientos}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Describa sus padecimientos médicos crónicos o condiciones previas..."
                                    rows="3"
                                />
                            </div>
                        </div>

                        <div className="form-row-full">
                            <div className="input-group full-width">
                                <label>Alergias</label>
                                <textarea
                                    name="alergias"
                                    value={profileData.alergias}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Lista de alergias conocidas..."
                                    rows="2"
                                />
                            </div>
                        </div>

                        <div className="form-row-full">
                            <div className="input-group full-width">
                                <label>Condiciones Médicas</label>
                                <textarea
                                    name="condicionesMedicas"
                                    value={profileData.condicionesMedicas}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Otras condiciones médicas relevantes..."
                                    rows="2"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Información de Contacto</h3>
                        
                        <div className="form-row">
                            <div className="input-group">
                                <label>Teléfono</label>
                                <input
                                    type="tel"
                                    name="telefono"
                                    value={profileData.telefono}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="+1 234 567 8900"
                                />
                            </div>
                            
                            <div className="input-group">
                                <label>Dirección</label>
                                <input
                                    type="text"
                                    name="direccion"
                                    value={profileData.direccion}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Dirección completa"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-actions-container">
                        <div className="actions-row">
                            {!isEditing ? (
                                <button 
                                    type="button" 
                                    className="action-btn edit-btn"
                                    onClick={handleEdit}
                                >
                                    Editar Perfil
                                </button>
                            ) : (
                                <>
                                    <button 
                                        type="button" 
                                        className="action-btn save-btn"
                                        onClick={handleSave}
                                    >
                                        Guardar Cambios
                                    </button>
                                    <button 
                                        type="button" 
                                        className="action-btn cancel-btn"
                                        onClick={handleCancel}
                                    >
                                        Cancelar
                                    </button>
                                </>
                            )}
                            
                            <button 
                                type="button" 
                                className="action-btn edit-btn"
                                onClick={handleHealthProfile} 
                            >
                                Ver Notificaciones
                            </button>
                            
                            <button 
                                type="button" 
                                onClick={handleSolicitarDiagnostico}
                                className="action-btn edit-btn"
                            >
                                Solicitar Diagnóstico
                                
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}