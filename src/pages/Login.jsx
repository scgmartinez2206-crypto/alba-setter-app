import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError('Email o contraseña incorrectos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      background: 'linear-gradient(135deg, #F3F0FF 0%, #F9F7FB 100%)',
    }}>
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}>
        <div style={{
          background: 'white',
          padding: '3rem',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          width: '100%',
          maxWidth: '420px',
        }}>
          <div style={{ marginBottom: '0.5rem' }}>
            <h1 style={{
              fontSize: '2.2rem',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #185FA5, #BA7517)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Playfair Display, serif',
            }}>
              Alba Beauty
            </h1>
          </div>
          <p style={{ color: '#6B7280', marginBottom: '2.5rem', fontSize: '0.95rem' }}>
            Sistema de Gestión para Setters
          </p>

          {error && (
            <div style={{
              background: '#FEE2E2',
              color: '#DC2626',
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '1.5rem',
              fontSize: '0.9rem',
              border: '1px solid #FECACA',
            }}>
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.6rem',
                fontSize: '0.85rem',
                fontWeight: '600',
                color: '#1A1A1A',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                style={{
                  width: '100%',
                  padding: '0.875rem',
                  border: '1px solid #E5E7EB',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.25s ease',
                  outline: 'none',
                }}
                onFocus={(e) => e.target.style.borderColor = '#BA7517'}
                onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
                required
              />
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.6rem',
                fontSize: '0.85rem',
                fontWeight: '600',
                color: '#1A1A1A',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}>
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '0.875rem',
                  border: '1px solid #E5E7EB',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.25s ease',
                  outline: 'none',
                }}
                onFocus={(e) => e.target.style.borderColor = '#BA7517'}
                onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.875rem',
                background: 'linear-gradient(135deg, #185FA5, #0C447C)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontWeight: '600',
                fontSize: '0.95rem',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(24, 95, 165, 0.25)',
              }}
              onMouseEnter={(e) => {
                if (!loading) e.target.style.boxShadow = '0 8px 20px rgba(24, 95, 165, 0.35)';
              }}
              onMouseLeave={(e) => {
                if (!loading) e.target.style.boxShadow = '0 4px 12px rgba(24, 95, 165, 0.25)';
              }}
            >
              {loading ? '⏳ Ingresando...' : '🚀 Ingresar'}
            </button>
          </form>

          <p style={{
            marginTop: '1.5rem',
            textAlign: 'center',
            fontSize: '0.8rem',
            color: '#9CA3AF',
          }}>
            Usa tus credenciales de Firebase
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
