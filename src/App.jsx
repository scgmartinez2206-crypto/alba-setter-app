import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #F3F0FF 0%, #F9F7FB 100%)',
      }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ color: '#185FA5', fontSize: '2rem', marginBottom: '1rem' }}>
            ✨ Alba Beauty & Academy
          </h1>
          <p style={{ color: '#6B7280' }}>Cargando tu sistema...</p>
        </div>
      </div>
    );
  }

  return user ? <Dashboard user={user} /> : <Login />;
}

export default App;
