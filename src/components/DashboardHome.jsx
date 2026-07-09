import React from 'react';

function DashboardHome({ prospects }) {
  const calientes = prospects.filter(p => p.temperature === 'caliente').length;
  const tibios = prospects.filter(p => p.temperature === 'tibio').length;
  const frios = prospects.filter(p => p.temperature === 'frio').length;
  const comisionPotencial = prospects.length * 150; // Estimado

  const KPICard = ({ icon, value, label, subtitle }) => (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '2rem',
      border: '1px solid #E5E7EB',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.08)';
      e.currentTarget.style.transform = 'translateY(-5px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
      e.currentTarget.style.transform = 'translateY(0)';
    }}
    >
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{icon}</div>
      <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#185FA5', marginBottom: '0.5rem' }}>
        {value}
      </div>
      <div style={{ fontSize: '0.85rem', color: '#6B7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        {label}
      </div>
      {subtitle && <div style={{ fontSize: '0.8rem', color: '#9CA3AF', marginTop: '0.5rem' }}>{subtitle}</div>}
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#1A1A1A' }}>
          ¡Bienvenida, Setter! ✨
        </h1>
        <p style={{ color: '#6B7280', fontSize: '0.95rem' }}>
          Aquí tienes tu resumen del día. Enfócate, ejecuta y conviértete ✨
        </p>
      </div>

      {/* KPIs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem',
      }}>
        <KPICard 
          icon="📞" 
          value={prospects.length} 
          label="Prospectos Totales"
          subtitle="Ver tracker →"
        />
        <KPICard 
          icon="📅" 
          value={Math.max(0, Math.floor(prospects.length * 0.2))} 
          label="Agendados"
          subtitle="Meta: 1-2 por día"
        />
        <KPICard 
          icon="💰" 
          value={`$${comisionPotencial.toLocaleString()}`} 
          label="Comisión Potencial"
          subtitle="5-7% por venta"
        />
        <KPICard 
          icon="🎯" 
          value={prospects.length > 0 ? Math.round((calientes / prospects.length) * 100) : 0 + '%'} 
          label="Tasa Conversión"
          subtitle="Meta: 15-20%"
        />
      </div>

      {/* LEADS POR TEMPERATURA */}
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '2rem',
        border: '1px solid #E5E7EB',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      }}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.3rem', color: '#1A1A1A' }}>
          🔥 Leads por Temperatura
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1.5rem',
        }}>
          <div style={{
            background: 'rgba(226, 75, 74, 0.05)',
            padding: '1.5rem',
            borderRadius: '12px',
            textAlign: 'center',
            border: '1px solid rgba(226, 75, 74, 0.1)',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔥</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#E24B4A' }}>
              {calientes}
            </div>
            <div style={{ fontSize: '0.85rem', color: '#6B7280', marginTop: '0.5rem' }}>
              Calientes ({prospects.length > 0 ? Math.round((calientes / prospects.length) * 100) : 0}%)
            </div>
          </div>

          <div style={{
            background: 'rgba(186, 117, 23, 0.05)',
            padding: '1.5rem',
            borderRadius: '12px',
            textAlign: 'center',
            border: '1px solid rgba(186, 117, 23, 0.1)',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌡️</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#BA7517' }}>
              {tibios}
            </div>
            <div style={{ fontSize: '0.85rem', color: '#6B7280', marginTop: '0.5rem' }}>
              Tibios ({prospects.length > 0 ? Math.round((tibios / prospects.length) * 100) : 0}%)
            </div>
          </div>

          <div style={{
            background: 'rgba(136, 135, 128, 0.05)',
            padding: '1.5rem',
            borderRadius: '12px',
            textAlign: 'center',
            border: '1px solid rgba(136, 135, 128, 0.1)',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>❄️</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#888780' }}>
              {frios}
            </div>
            <div style={{ fontSize: '0.85rem', color: '#6B7280', marginTop: '0.5rem' }}>
              Fríos ({prospects.length > 0 ? Math.round((frios / prospects.length) * 100) : 0}%)
            </div>
          </div>
        </div>
      </div>

      {/* PRÓXIMAS ACCIONES */}
      <div style={{
        background: 'linear-gradient(135deg, #E6F1FB 0%, #F0F4F9 100%)',
        borderRadius: '16px',
        padding: '2rem',
        marginTop: '2rem',
        border: '1px solid #D0E3F5',
      }}>
        <h3 style={{ marginBottom: '1rem', color: '#185FA5' }}>📌 Próximas Acciones</h3>
        <ul style={{ color: '#6B7280', lineHeight: '1.8', fontSize: '0.95rem' }}>
          <li>✅ Revisar checklist de apertura</li>
          <li>📞 Contactar {Math.max(10 - prospects.length, 10)} prospectos nuevos</li>
          <li>🔥 Hacer seguimiento a {calientes} leads calientes</li>
          <li>💾 Mantener tracker actualizado</li>
        </ul>
      </div>
    </div>
  );
}

export default DashboardHome;
