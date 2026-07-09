import React, { useState } from 'react';

const productos = [
  {
    nombre: "Curso Básico",
    precio: 300,
    duracion: "1 día",
    reserva: "Sin reserva",
    horario: "10am-5pm",
    bonos: false,
  },
  {
    nombre: "Paquete 1",
    precio: 1800,
    duracion: "3 días",
    reserva: "$500",
    horario: "8h diarias",
    bonos: false,
  },
  {
    nombre: "Paquete 2",
    precio: 2800,
    duracion: "4 días",
    reserva: "$600",
    horario: "8h diarias",
    bonos: true,
  },
  {
    nombre: "Paquete 3",
    precio: 3500,
    duracion: "5 días",
    reserva: "$700",
    horario: "8h diarias",
    bonos: true,
  },
  {
    nombre: "Curso Avanzado",
    precio: 1500,
    duracion: "2 días",
    reserva: "Variable",
    horario: "8h diarias",
    bonos: false,
  },
];

function Productos() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem', color: '#1A1A1A', fontSize: '1.5rem' }}>📦 Los 5 Productos</h2>
      <p style={{ color: '#6B7280', marginBottom: '2rem', fontSize: '0.9rem' }}>
        Información oficial de Alba Beauty & Academy
      </p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem',
      }}>
        {productos.map((p, i) => (
          <div
            key={i}
            onClick={() => setSelected(i)}
            style={{
              background: selected === i ? 'linear-gradient(135deg, #E6F1FB 0%, #F0F4F9 100%)' : 'white',
              border: selected === i ? '2px solid #185FA5' : '1px solid #E5E7EB',
              borderRadius: '16px',
              padding: '1.5rem',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: selected === i ? '0 8px 20px rgba(24, 95, 165, 0.15)' : '0 2px 8px rgba(0,0,0,0.04)',
            }}
            onMouseEnter={(e) => {
              if (selected !== i) {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(24, 95, 165, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (selected !== i) {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
            <div style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#185FA5',
              marginBottom: '0.5rem',
              fontFamily: 'Playfair Display, serif',
            }}>
              ${p.precio}
            </div>
            <div style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.3rem', color: '#1A1A1A' }}>
              {p.nombre}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#6B7280', marginBottom: '0.5rem' }}>
              ⏱ {p.duracion}
            </div>
            {p.bonos && (
              <div style={{
                display: 'inline-block',
                background: 'rgba(99, 153, 34, 0.15)',
                color: '#3B6D11',
                padding: '0.4rem 0.7rem',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}>
                ✓ BONUS
              </div>
            )}
          </div>
        ))}
      </div>

      {selected !== null && (
        <div style={{
          background: 'linear-gradient(135deg, #E6F1FB 0%, #F0F4F9 100%)',
          borderRadius: '16px',
          padding: '2rem',
          border: '1px solid #D0E3F5',
          animation: 'slideDown 0.3s ease',
        }}>
          <h3 style={{
            marginBottom: '1.5rem',
            color: '#185FA5',
            fontSize: '1.3rem',
            fontFamily: 'Playfair Display, serif',
          }}>
            {productos[selected].nombre}
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1.5rem',
          }}>
            <div>
              <p style={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Precio</p>
              <p style={{ fontSize: '1.8rem', fontWeight: '700', color: '#185FA5' }}>
                ${productos[selected].precio}
              </p>
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Duración</p>
              <p style={{ fontSize: '1.8rem', fontWeight: '700', color: '#BA7517' }}>
                {productos[selected].duracion}
              </p>
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Horario</p>
              <p style={{ fontSize: '1.8rem', fontWeight: '700', color: '#639922' }}>
                {productos[selected].horario}
              </p>
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Reserva</p>
              <p style={{ fontSize: '1.8rem', fontWeight: '700' }}>
                {productos[selected].reserva}
              </p>
            </div>
          </div>

          {productos[selected].bonos && (
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              background: 'rgba(99, 153, 34, 0.1)',
              border: '1px solid rgba(99, 153, 34, 0.2)',
              borderRadius: '10px',
              color: '#3B6D11',
              fontSize: '0.9rem',
            }}>
              💝 <strong>Este producto incluye BONOS especiales</strong>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Productos;
