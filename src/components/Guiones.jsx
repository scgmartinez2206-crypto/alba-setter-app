import React from 'react';

const guiones = [
  {
    escenario: "Lista de 101 personas",
    apertura: "Hola [Nombre] 😊\n\nSoy [Setter], del equipo de Alba Beauty & Academy.\n\nEstábamos revisando personas que en algún momento mostraron interés y quería preguntarte...\n\n¿Sigues con la idea de crecer profesionalmente en micropigmentación?",
    contexto: "Base antigua sin seguimiento. Acércate con calidez, no como venta."
  },
  {
    escenario: "ManyChat",
    apertura: "Hola [Nombre] 😊\n\nSoy [Setter]. Vi la información que compartiste y me dio curiosidad...\n\n¿Qué fue exactamente lo que te motivó a escribirnos?",
    contexto: "Leads 'calientes', escribieron directamente. Verifica qué info ya tiene ManyChat."
  },
  {
    escenario: "Reacciones a historias",
    apertura: "PERSONALIZA SEGÚN:\n\nAVANTES/DESPUÉS: ¿Qué te llamó la atención?\nCASO ÉXITO: ¿Te sentiste identificada?\nVIDEO ENSEÑANDO: ¿Qué te gustó?",
    contexto: "NUNCA genérico. Lee primero la historia. La reacción te dice de qué hablar."
  },
  {
    escenario: "Comentarios en publicaciones",
    apertura: "Hola 😊\n\nGracias por comentar.\n\nMe dio curiosidad... ¿Qué fue lo que más te llamó la atención?",
    contexto: "Lee comentario + publicación. Conecta ambos para personalizar."
  },
  {
    escenario: "Seguidores nuevos",
    apertura: "REVISA PERFIL: ¿Trabaja belleza? ¿Qué servicios? ¿Emprendimiento o estudiante?\n\nPersonaliza según lo que veas, no genérico.",
    contexto: "30 segundos de investigación cambian todo el resultado."
  },
  {
    escenario: "Interacciones repetidas",
    apertura: "Hola 😊\n\nVi que ves varios de nuestros contenidos.\n\nMe dio curiosidad... ¿Qué despertó tu interés en micropigmentación?",
    contexto: "Persona 'caliente'. Reconoce su interés previo, no llegues como desconocido."
  }
];

function Guiones() {
  const [selectedIndex, setSelectedIndex] = React.useState(null);

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem', color: '#1A1A1A', fontSize: '1.5rem' }}>💬 Guiones por Escenario</h2>
      <p style={{ color: '#6B7280', marginBottom: '2rem', fontSize: '0.9rem' }}>
        6 formas de abrir conversación según el origen del lead
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {guiones.map((g, i) => (
          <div
            key={i}
            onClick={() => setSelectedIndex(selectedIndex === i ? null : i)}
            style={{
              background: selectedIndex === i ? 'linear-gradient(135deg, #E6F1FB 0%, #F0F4F9 100%)' : 'white',
              border: selectedIndex === i ? '2px solid #185FA5' : '1px solid #E5E7EB',
              borderRadius: '12px',
              padding: '1.5rem',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: selectedIndex === i ? '0 8px 20px rgba(24, 95, 165, 0.15)' : '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            <h4 style={{ color: selectedIndex === i ? '#185FA5' : '#1A1A1A', marginBottom: '0.5rem', fontSize: '0.95rem', fontWeight: '600' }}>
              {g.escenario}
            </h4>
            {selectedIndex !== i && (
              <p style={{ fontSize: '0.8rem', color: '#6B7280' }}>Haz click para ver guión →</p>
            )}
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          border: '1px solid #E5E7EB',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          animation: 'slideDown 0.3s ease',
        }}>
          <h3 style={{ marginBottom: '1.5rem', color: '#185FA5', fontSize: '1.2rem' }}>
            💬 {guiones[selectedIndex].escenario}
          </h3>

          <div style={{
            background: '#E6F1FB',
            borderLeft: '4px solid #185FA5',
            padding: '1.5rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
            fontFamily: 'monospace',
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            fontSize: '0.9rem',
            lineHeight: '1.7',
            color: '#1A1A1A',
          }}>
            {guiones[selectedIndex].apertura}
          </div>

          <div style={{
            background: '#FEF3C7',
            borderLeft: '4px solid #FFA500',
            padding: '1.5rem',
            borderRadius: '8px',
            fontSize: '0.9rem',
            lineHeight: '1.6',
            color: '#6B3800',
          }}>
            <strong>💡 Contexto:</strong> {guiones[selectedIndex].contexto}
          </div>
        </div>
      )}
    </div>
  );
}

export default Guiones;
