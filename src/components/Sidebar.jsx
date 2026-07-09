import React from 'react';

function Sidebar({ activeTab, setActiveTab, onLogout, user }) {
  const secciones = [
    {
      titulo: 'PILLAR 1: OPERACIONES',
      tabs: [
        { id: 'dashboard', label: 'Dashboard', icon: '📈' },
        { id: 'apertura', label: 'Apertura del Día', icon: '✅' },
        { id: 'dia', label: '4 Prioridades', icon: '⚡' },
        { id: 'cierre', label: 'Cierre del Día', icon: '🌙' },
      ]
    },
    {
      titulo: 'PILLAR 2: CONOCIMIENTO',
      tabs: [
        { id: 'productos', label: 'Productos', icon: '📦' },
        { id: 'guiones', label: 'Guiones', icon: '💬' },
        { id: 'objeciones', label: 'Objeciones', icon: '🚧' },
      ]
    },
    {
      titulo: 'PILLAR 3: SEGUIMIENTO',
      tabs: [
        { id: 'tracker', label: 'Tracker', icon: '👥' },
      ]
    }
  ];

  return (
    <aside style={{
      width: '260px',
      background: '#0F172A',
      color: 'white',
      padding: '2rem 1rem',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
      borderRight: '1px solid rgba(255,255,255,0.1)',
    }}>
      {/* LOGO */}
      <div style={{
        marginBottom: '2rem',
        paddingBottom: '1.5rem',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}>
        <h2 style={{
          fontSize: '1.4rem',
          fontFamily: 'Playfair Display, serif',
          fontWeight: '700',
          background: 'linear-gradient(135deg, #BA7517, #D4943D)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.3rem',
        }}>
          ✨ Alba
        </h2>
        <p style={{ fontSize: '0.7rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '1px' }}>
          Beauty & Academy
        </p>
      </div>

      {/* USUARIO */}
      <div style={{
        background: 'rgba(255,255,255,0.05)',
        padding: '1rem',
        borderRadius: '10px',
        marginBottom: '2rem',
        fontSize: '0.8rem',
      }}>
        <div style={{ opacity: 0.7, marginBottom: '0.3rem' }}>Setter</div>
        <div style={{ fontWeight: '600', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {user.email}
        </div>
      </div>

      {/* NAVEGACIÓN */}
      <nav style={{ flex: 1, marginBottom: '2rem' }}>
        {secciones.map((seccion, idx) => (
          <div key={idx} style={{ marginBottom: '2rem' }}>
            <h3 style={{
              fontSize: '0.7rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: 'rgba(255,255,255,0.5)',
              marginBottom: '0.8rem',
              paddingLeft: '0.5rem',
            }}>
              {seccion.titulo}
            </h3>
            {seccion.tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  width: '100%',
                  padding: '0.8rem 1rem',
                  background: activeTab === tab.id ? 'rgba(24, 95, 165, 0.2)' : 'transparent',
                  border: 'none',
                  color: activeTab === tab.id ? '#60A5FA' : 'rgba(255,255,255,0.7)',
                  borderRadius: '8px',
                  marginBottom: '0.4rem',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  fontSize: '0.9rem',
                  fontWeight: activeTab === tab.id ? '600' : '500',
                  borderLeft: activeTab === tab.id ? '3px solid #60A5FA' : '3px solid transparent',
                  paddingLeft: activeTab === tab.id ? 'calc(1rem - 3px)' : '1rem',
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        ))}
      </nav>

      {/* BOTÓN LOGOUT */}
      <button
        onClick={onLogout}
        style={{
          padding: '0.8rem 1rem',
          background: 'rgba(226, 75, 74, 0.15)',
          border: '1px solid rgba(226, 75, 74, 0.3)',
          color: '#FCA5A5',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '0.9rem',
          fontWeight: '600',
          transition: 'all 0.25s ease',
        }}
        onMouseEnter={(e) => {
          e.target.style.background = 'rgba(226, 75, 74, 0.25)';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'rgba(226, 75, 74, 0.15)';
        }}
      >
        🚪 Salir
      </button>
    </aside>
  );
}

export default Sidebar;
