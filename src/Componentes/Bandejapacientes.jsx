import React, { useState } from 'react';
import './BandejaPacientes.css';

const BandejaPacientes = ({ pacientes = [], onSeleccionarPaciente }) => {
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  // Datos de ejemplo si no se proporcionan
  const pacientesEjemplo = [
    {
      id: 1,
      nombre: 'Adriel Concepcion',
      edad: 21,
      genero: 'M',
      diagnostico: 'fiebre ',
      fechaIngreso: '2025-11-07',
      estado: 'Crítico',
      prioridad: 'Alta',
      ultimaVisita: '2025-11-07'
    },
    {
      id: 2,
      nombre: 'Ernesto Acosta',
      edad: 21,
      genero: 'M',
      diagnostico: 'Diabetes tipo 2',
      fechaIngreso: '2025-11-07',
      estado: 'Mejorando',
      prioridad: 'Baja',
      ultimaVisita: '2025-11-07'
    },
    {
      id: 3,
      nombre: 'Maria Amelia',
      edad: 21,
      genero: 'F',
      diagnostico: 'Control prenatal',
      fechaIngreso: '2025-11-07',
      estado: 'Estable',
      prioridad: 'Media',
      ultimaVisita: '2025-11-07'
    }
  ];

  const listaPacientes = pacientes.length > 0 ? pacientes : pacientesEjemplo;

  // Filtrar pacientes
  const pacientesFiltrados = listaPacientes.filter(paciente => {
    const coincideEstado = filtroEstado === 'Todos' || paciente.estado === filtroEstado;
    const coincideBusqueda = paciente.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                            paciente.diagnostico.toLowerCase().includes(busqueda.toLowerCase());
    
    return coincideEstado && coincideBusqueda;
  });

  const getClasePrioridad = (prioridad) => {
    switch(prioridad) {
      case 'Alta': return 'prioridad-alta';
      case 'Media': return 'prioridad-media';
      case 'Baja': return 'prioridad-baja';
      default: return '';
    }
  };

  const getIconoEstado = (estado) => {
    switch(estado) {
      case 'Crítico': return '🔴';
      case 'Estable': return '🟢';
      case 'Mejorando': return '🟡';
      default: return '⚪';
    }
  };

  return (
    <div className="bandeja-pacientes">
      {/* Header de la bandeja */}
      <div className="bandeja-header">
        <h2>Bandeja de Pacientes</h2>
        <div className="bandeja-controles">
          <div className="busqueda-pacientes">
            <input
              type="text"
              placeholder="Buscar paciente o diagnóstico..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="input-busqueda"
            />
          </div>
          
          <div className="filtro-estado">
            <select 
              value={filtroEstado} 
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="select-filtro"
            >
              <option value="Todos">Todos los estados</option>
              <option value="Estable">Estable</option>
              <option value="Mejorando">Mejorando</option>
              <option value="Crítico">Crítico</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de pacientes */}
      <div className="lista-pacientes">
        {pacientesFiltrados.length === 0 ? (
          <div className="sin-pacientes">
            <p>No se encontraron pacientes</p>
          </div>
        ) : (
          pacientesFiltrados.map(paciente => (
            <div 
              key={paciente.id}
              className={`tarjeta-paciente ${getClasePrioridad(paciente.prioridad)}`}
              onClick={() => onSeleccionarPaciente && onSeleccionarPaciente(paciente)}
            >
              <div className="paciente-header">
                <div className="paciente-info-basica">
                  <h3 className="paciente-nombre">{paciente.nombre}</h3>
                  <span className="paciente-edad">{paciente.edad} años</span>
                  <span className="paciente-genero">{paciente.genero === 'F' ? '♀' : '♂'}</span>
                </div>
                <div className="paciente-estado">
                  <span className="icono-estado">
                    {getIconoEstado(paciente.estado)}
                  </span>
                  <span className="texto-estado">{paciente.estado}</span>
                </div>
              </div>

              <div className="paciente-diagnostico">
                <strong>Diagnóstico:</strong> {paciente.diagnostico}
              </div>

              <div className="paciente-metadata">
                <div className="metadata-item">
                  <span className="metadata-label">Ingreso:</span>
                  <span className="metadata-value">{paciente.fechaIngreso}</span>
                </div>
                <div className="metadata-item">
                  <span className="metadata-label">Última visita:</span>
                  <span className="metadata-value">{paciente.ultimaVisita}</span>
                </div>
                <div className="metadata-item">
                  <span className="metadata-label">Prioridad:</span>
                  <span className={`prioridad ${getClasePrioridad(paciente.prioridad)}`}>
                    {paciente.prioridad}
                  </span>
                </div>
              </div>

              {onSeleccionarPaciente && (
                <button className="btn-ver-detalles">
                  Ver detalles →
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* Resumen */}
      <div className="bandeja-resumen">
        <div className="resumen-item">
          <span className="resumen-cantidad">{pacientesFiltrados.length}</span>
          <span className="resumen-label">Pacientes mostrados</span>
        </div>
        <div className="resumen-item">
          <span className="resumen-cantidad">
            {listaPacientes.filter(p => p.prioridad === 'Alta').length}
          </span>
          <span className="resumen-label">Prioridad alta</span>
        </div>
      </div>
    </div>
  );
};

export default BandejaPacientes;