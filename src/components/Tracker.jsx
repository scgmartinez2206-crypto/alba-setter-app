import React, { useState } from 'react';
import { collection, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

function Tracker({ prospects, onProspectsChange, user }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    product: 'Paquete 1',
    temperature: 'tibio',
  });
  const [loading, setLoading] = useState(false);

  const handleAddProspect = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, 'prospects'), {
        ...formData,
        userId: user.uid,
        createdAt: new Date().toISOString(),
      });
      setFormData({ name: '', phone: '', product: 'Paquete 1', temperature: 'tibio' });
      setShowForm(false);
      onProspectsChange();
    } catch (error) {
      console.error('Error adding prospect:', error);
      alert('Error al agregar prospecto');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProspect = async (id) => {
    if (window.confirm('¿Estás segura que quieres eliminar este prospecto?')) {
      try {
        await deleteDoc(doc(db, 'prospects', id));
        onProspectsChange();
      } catch (error) {
        console.error('Error deleting prospect:', error);
      }
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ color: '#1A1A1A', fontSize: '1.5rem', marginBottom: '0.5rem' }}>👥 Tracker de Prospectos</h2>
          <p style={{ color: '#6B7280', fontSize: '0.9rem' }}>En tiempo real</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '0.75rem 1.5rem',
            background: 'linear-gradient(135deg, #185FA5, #0C447C)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '0.9rem',
            transition: 'all 0.25s ease',
            boxShadow: '0 4px 12px rgba(24, 95, 165, 0.25)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(24, 95, 165, 0.35)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(24, 95, 165, 0.25)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          {showForm ? '❌ Cancelar' : '➕ Nuevo Prospecto'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAddProspect} style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '16px',
          marginBottom: '2rem',
          border: '1px solid #E5E7EB',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem',
            marginBottom: '1rem',
          }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.75rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                color: '#1A1A1A',
                marginBottom: '0.5rem',
                letterSpacing: '0.5px',
              }}>
                Nombre
              </label>
              <input
                type="text"
                placeholder="Nombre del prospecto"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                }}
                required
              />
            </div>
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.75rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                color: '#1A1A1A',
                marginBottom: '0.5rem',
                letterSpacing: '0.5px',
              }}>
                Teléfono
              </label>
              <input
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                }}
                required
              />
            </div>
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.75rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                color: '#1A1A1A',
                marginBottom: '0.5rem',
                letterSpacing: '0.5px',
              }}>
                Producto
              </label>
              <select
                value={formData.product}
                onChange={(e) => setFormData({...formData, product: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                }}
              >
                <option>Curso Básico</option>
                <option>Paquete 1</option>
                <option>Paquete 2</option>
                <option>Paquete 3</option>
                <option>Curso Avanzado</option>
              </select>
            </div>
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.75rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                color: '#1A1A1A',
                marginBottom: '0.5rem',
                letterSpacing: '0.5px',
              }}>
                Temperatura
              </label>
              <select
                value={formData.temperature}
                onChange={(e) => setFormData({...formData, temperature: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                }}
              >
                <option value="caliente">🔥 Caliente</option>
                <option value="tibio">🌡️ Tibio</option>
                <option value="frio">❄️ Frío</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'linear-gradient(135deg, #639922, #3B6D11)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: '600',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? '⏳ Agregando...' : '✅ Agregar Prospecto'}
          </button>
        </form>
      )}

      <div style={{
        display: 'grid',
        gap: '1rem',
      }}>
        {prospects.length === 0 ? (
          <div style={{
            background: 'white',
            padding: '3rem',
            borderRadius: '16px',
            textAlign: 'center',
            color: '#6B7280',
            border: '1px solid #E5E7EB',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.5 }}>📋</div>
            <p style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>No hay prospectos aún</p>
            <p style={{ fontSize: '0.85rem' }}>¡Agrega tu primer prospecto para empezar a rastrear!</p>
          </div>
        ) : (
          prospects.map(prospect => (
            <div
              key={prospect.id}
              style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                border: '1px solid #E5E7EB',
                borderLeft: prospect.temperature === 'caliente' ? '4px solid #E24B4A' : prospect.temperature === 'tibio' ? '4px solid #BA7517' : '4px solid #888780',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'all 0.25s ease',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
              }}
            >
              <div style={{ flex: 1 }}>
                <h4 style={{ marginBottom: '0.5rem', color: '#1A1A1A', fontSize: '1rem', fontWeight: '600' }}>
                  {prospect.name}
                </h4>
                <div style={{ fontSize: '0.85rem', color: '#6B7280', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                  <span>📞 {prospect.phone}</span>
                  <span>📦 {prospect.product}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{
                  padding: '0.4rem 0.8rem',
                  background: prospect.temperature === 'caliente' ? 'rgba(226, 75, 74, 0.1)' : prospect.temperature === 'tibio' ? 'rgba(186, 117, 23, 0.1)' : 'rgba(136, 135, 128, 0.1)',
                  color: prospect.temperature === 'caliente' ? '#E24B4A' : prospect.temperature === 'tibio' ? '#BA7517' : '#888780',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}>
                  {prospect.temperature === 'caliente' ? '🔥' : prospect.temperature === 'tibio' ? '🌡️' : '❄️'} {prospect.temperature}
                </div>
                <button
                  onClick={() => handleDeleteProspect(prospect.id)}
                  style={{
                    padding: '0.5rem 1rem',
                    background: '#FEE2E2',
                    color: '#DC2626',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#FECACA';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#FEE2E2';
                  }}
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Tracker;
