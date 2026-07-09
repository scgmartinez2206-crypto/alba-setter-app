import React, { useState } from 'react';

const items = [
  "Revisar Grupo General Alba (anuncios, cambios)",
  "Revisar Grupo de Comprobantes (pagos, reportes)",
  "Revisar Google Sheets (seguimientos, citas de hoy)",
  "Revisar Google Forms (nuevos registros)",
  "Revisar tu agenda personal de hoy",
  "Revisar conversaciones abiertas (Instagram, WhatsApp)",
  "Verificar que todas las herramientas funcionan"
];

function ChecklistApertura() {
  const [checked, setChecked] = useState({});

  const toggleCheck = (index) => {
    setChecked(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const progress = Object.values(checked).filter(Boolean).length;
  const percentage = Math.round((progress / items.length) * 100);

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '2rem',
      border: '1px solid #E5E7EB',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    }}>
      <h2 style={{ marginBottom: '0.5rem', color: '#1A1A1A', fontSize: '1.5rem' }}>✅ Checklist de Apertura</h2>
      <p style={{ color: '#6B7280', marginBottom: '2rem', fontSize: '0.9rem' }}>
        8:00 a.m. • Completa estos pasos antes de empezar (50-70 min)
      </p>
      
      <div style={{ marginBottom: '2rem' }}>
        {items.map((item, i) => (
          <div
            key={i}
            onClick={() => toggleCheck(i)}
            style={{
              display: 'flex',
              gap: '1rem',
              padding: '1rem',
              background: checked[i] ? '#F3F4F6' : 'white',
              borderRadius: '10px',
              marginBottom: '0.75rem',
              border: checked[i] ? '1px solid #D1D5DB' : '1px solid #E5E7EB',
              alignItems: 'flex-start',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => {
              if (!checked[i]) e.currentTarget.style.borderColor = '#BA7517';
            }}
            onMouseLeave={(e) => {
              if (!checked[i]) e.currentTarget.style.borderColor = '#E5E7EB';
            }}
          >
            <input
              type="checkbox"
              checked={checked[i] || false}
              onChange={() => toggleCheck(i)}
              style={{
                width: '20px',
                height: '20px',
                cursor: 'pointer',
                accentColor: '#185FA5',
                marginTop: '2px',
                flex: '0 0 auto',
              }}
            />
            <label style={{
              flex: 1,
              cursor: 'pointer',
              textDecoration: checked[i] ? 'line-through' : 'none',
              opacity: checked[i] ? 0.6 : 1,
              color: checked[i] ? '#6B7280' : '#1A1A1A',
              transition: 'all 0.25s ease',
              fontSize: '0.95rem',
            }}>
              {item}
            </label>
          </div>
        ))}
      </div>

      <div style={{
        background: '#F9FAFB',
        padding: '1.5rem',
        borderRadius: '12px',
        border: '1px solid #E5E7EB',
      }}>
        <div style={{
          height: '8px',
          background: '#E5E7EB',
          borderRadius: '4px',
          marginBottom: '1rem',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, #639922, #185FA5)',
            width: `${percentage}%`,
            transition: 'width 0.3s ease',
            borderRadius: '4px',
          }} />
        </div>
        <p style={{
          fontSize: '0.85rem',
          color: '#6B7280',
          textAlign: 'right',
          fontWeight: '600',
        }}>
          {progress}/{items.length} completados • {percentage}%
        </p>
      </div>
    </div>
  );
}

export default ChecklistApertura;
