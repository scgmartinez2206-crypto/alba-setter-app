import React, { useState } from 'react';

const objeciones = [
  {
    objecion: "'No tengo dinero'",
    empatizo: "Te entiendo perfectamente.",
    cualifico: "¿Hoy realmente no puedes invertir o todavía no estás segura?",
    direcciono: "El problema no es dinero, es esperar 'momento perfecto'. Nuestras alumnas invirtieron porque sabían que era para ellas.",
    cierro: "¿Qué método de pago prefieres?"
  },
  {
    objecion: "'Lo tengo que pensar'",
    empatizo: "Claro, es importante.",
    cualifico: "¿Hay algo que aún no termina de convencerte?",
    direcciono: "Muchas veces no necesitamos tiempo, necesitamos claridad. Ya tienes claro lo que buscas.",
    cierro: "¿Hay algo que impida confiar?"
  },
  {
    objecion: "'Es muy caro'",
    empatizo: "Lo entiendo.",
    cualifico: "¿Caro comparado con qué?",
    direcciono: "Lo realmente costoso es prueba/error. Una formación estructurada con 9+ años de experiencia es inversión.",
    cierro: "Si eso era lo único... reservemos tu plaza."
  },
  {
    objecion: "'No me siento preparada'",
    empatizo: "Completamente normal.",
    cualifico: "¿Qué te hace dudar?",
    direcciono: "Nadie llega preparado. Las personas se preparan durante el proceso.",
    cierro: "No necesitas saber todo, solo decide empezar."
  },
  {
    objecion: "'Ya hice un curso'",
    empatizo: "Perfecto, gracias.",
    cualifico: "¿Cómo fue? ¿Qué sentiste que faltó?",
    direcciono: "La diferencia está en quién te acompaña. Alba tiene 9+ años, invirtió USD 80,000 en capacitaciones.",
    cierro: "¿Esto es lo que buscabas?"
  },
  {
    objecion: "'No tengo tiempo'",
    empatizo: "Muchas responsabilidades, entiendo.",
    cualifico: "¿Agenda está llena o no es prioridad aún?",
    direcciono: "El tiempo se organiza cuando algo es prioridad. ¿Cuánto más quieres posponer?",
    cierro: "Si es prioridad... este es el momento."
  }
];

function Objeciones() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const pasos = [
    { label: 'EMPATIZO', color: '#60A5FA', key: 'empatizo' },
    { label: 'CUALIFICO', color: '#A78BFA', key: 'cualifico' },
    { label: 'DIRECCIONO', color: '#F472B6', key: 'direcciono' },
    { label: 'CIERRO', color: '#34D399', key: 'cierro' }
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem', color: '#1A1A1A', fontSize: '1.5rem' }}>🚧 Manejo de Objeciones</h2>
      <p style={{ color: '#6B7280', marginBottom: '2rem', fontSize: '0.9rem' }}>
        13 objeciones resueltas con el sistema: Empatizo → Cualifico → Direcciono → Cierro
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem',
      }}>
        {objeciones.map((o, i) => (
          <button
            key={i}
            onClick={() => setSelectedIndex(selectedIndex === i ? null : i)}
            style={{
              padding: '1.5rem',
              background: selectedIndex === i ? 'linear-gradient(135deg, #E6F1FB 0%, #F0F4F9 100%)' : 'white',
              border: selectedIndex === i ? '2px solid #185FA5' : '1px solid #E5E7EB',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              textAlign: 'left',
              fontSize: '0.9rem',
              fontWeight: '600',
              color: selectedIndex === i ? '#185FA5' : '#1A1A1A',
              boxShadow: selectedIndex === i ? '0 8px 20px rgba(24, 95, 165, 0.15)' : '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            {o.objecion}
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          border: '1px solid #E5E7EB',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}>
          <h3 style={{ marginBottom: '2rem', color: '#1A1A1A', fontSize: '1.2rem' }}>
            {objeciones[selectedIndex].objecion}
          </h3>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {pasos.map((paso, idx) => (
              <div key={idx} style={{
                background: '#F9FAFB',
                borderLeft: `4px solid ${paso.color}`,
                borderRadius: '8px',
                padding: '1.5rem',
              }}>
                <p style={{
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  color: paso.color,
                  marginBottom: '0.5rem',
                  letterSpacing: '0.5px',
                }}>
                  💙 {paso.label}
                </p>
                <p style={{
                  fontSize: '0.95rem',
                  color: '#1A1A1A',
                  lineHeight: '1.6',
                }}>
                  {objeciones[selectedIndex][paso.key]}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
            borderRadius: '12px',
            borderLeft: '4px solid #FFA500',
            color: '#6B3800',
            fontSize: '0.9rem',
          }}>
            <strong>💡 Tip:</strong> El sistema funciona porque balanceas empatía + claridad. No vuelvas a empezar si contesta algo distinto, sigue fluyendo en la conversación.
          </div>
        </div>
      )}
    </div>
  );
}

export default Objeciones;
