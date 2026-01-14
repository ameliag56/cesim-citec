import './HealthProfile.css'; 

export default function HealthProfile({ goToProfile }) {
  
  // Datos de ejemplo para las notificaciones
  const notifications = [
    {
      id: 1,
      title: "Recordatorio de cita médica",
      message: "Tienes una cita con el Dr. Adriel el próximo viernes a las 10:00 AM",
      date: "2025-011-7",
      time: "09:30",
      type: "appointment",
      read: false
    },
    {
      id: 3,
      title: "Recordatorio de medicación",
      message: "No olvides tomar tu medicación esta noche",
      date: "2025-011-7",
      time: "18:45",
      type: "medication",
      read: true
    },
    {
      id: 4,
      title: "Mensaje del médico",
      message: "El Dr. Adriel te ha enviado un mensaje sobre tu tratamiento",
      date: "2025-011-7",
      time: "11:15",
      type: "message",
      read: true
    }
  ];

  // Función para marcar notificación como leída
  const markAsRead = (notificationId) => {
    // Aquí iría la lógica para marcar como leída
    console.log(`Marcando notificación ${notificationId} como leída`);
  };

  // Función para eliminar notificación
  const deleteNotification = (notificationId) => {
    // Aquí iría la lógica para eliminar
    console.log(`Eliminando notificación ${notificationId}`);
  };

  // Función para formatear la fecha
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Contador de notificaciones no leídas
  const unreadCount = notifications.filter(notification => !notification.read).length;

  return (
    <div className="health-profile-container">
      <div className="health-profile-card">
        {/* Botón para volver a Profile */}
        <div className="back-header">
          <button 
            type="button" 
            className="back-btn"
            onClick={goToProfile}
          >
            ← Volver al Perfil
          </button>
        </div>

        {/* Header de notificaciones */}
        <div className="notifications-header">
          <h2>Bandeja de Notificaciones</h2>
          <div className="notifications-counter">
            <span className="counter-badge">{unreadCount}</span>
            <span>No leídas</span>
          </div>
        </div>

        {/* Lista de notificaciones */}
        <div className="notifications-list">
          {notifications.length === 0 ? (
            <div className="empty-notifications">
              <p>No tienes notificaciones</p>
            </div>
          ) : (
            notifications.map(notification => (
              <div 
                key={notification.id} 
                className={`notification-item ${notification.read ? 'read' : 'unread'}`}
              >
                <div className="notification-icon">
                  {notification.type === 'appointment' && '📅'}
                  {notification.type === 'results' && '📊'}
                  {notification.type === 'medication' && '💊'}
                  {notification.type === 'message' && '✉️'}
                </div>
                
                <div className="notification-content">
                  <div className="notification-header">
                    <h4 className="notification-title">{notification.title}</h4>
                    {!notification.read && <span className="unread-dot"></span>}
                  </div>
                  <p className="notification-message">{notification.message}</p>
                  <div className="notification-meta">
                    <span className="notification-date">
                      {formatDate(notification.date)} a las {notification.time}
                    </span>
                  </div>
                </div>

                <div className="notification-actions">
                  {!notification.read && (
                    <button 
                      className="action-btn mark-read"
                      onClick={() => markAsRead(notification.id)}
                      title="Marcar como leída"
                    >
                      ✓
                    </button>
                  )}
                  <button 
                    className="action-btn delete"
                    onClick={() => deleteNotification(notification.id)}
                    title="Eliminar notificación"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Acciones globales */}
        <div className="notifications-actions">
          <button className="btn-secondary">
            Marcar todas como leídas
          </button>
          <button className="btn-secondary">
            Eliminar todas
          </button>
        </div>
      </div>
    </div>
  );
}



            