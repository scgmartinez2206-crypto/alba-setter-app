import React, { useState, useEffect, useCallback } from 'react';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';
import Sidebar from '../components/Sidebar';
import DashboardHome from '../components/DashboardHome';
import ChecklistApertura from '../components/ChecklistApertura';
import Productos from '../components/Productos';
import Guiones from '../components/Guiones';
import Objeciones from '../components/Objeciones';
import Tracker from '../components/Tracker';

function Dashboard({ user }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [prospects, setProspects] = useState([]);

  const loadProspects = useCallback(async () => {
    try {
      const q = query(collection(db, 'prospects'), where('userId', '==', user.uid));
      const snapshot = await getDocs(q);
      setProspects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error('Error loading prospects:', error);
    }
  }, [user.uid]);

  useEffect(() => {
    loadProspects();
  }, [loadProspects]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #F3F0FF 0%, #F9F7FB 100%)' }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} user={user} />
      
      <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {activeTab === 'dashboard' && <DashboardHome prospects={prospects} />}
          {activeTab === 'apertura' && <ChecklistApertura />}
          {activeTab === 'dia' && <div style={{ background: 'white', padding: '2rem', borderRadius: '16px' }}><h2>⚡ 4 Prioridades del Día</h2><p style={{ marginTop: '1rem', color: '#6B7280' }}>Proximamente...</p></div>}
          {activeTab === 'cierre' && <div style={{ background: 'white', padding: '2rem', borderRadius: '16px' }}><h2>🌙 Checklist de Cierre</h2><p style={{ marginTop: '1rem', color: '#6B7280' }}>Proximamente...</p></div>}
          {activeTab === 'productos' && <Productos />}
          {activeTab === 'guiones' && <Guiones />}
          {activeTab === 'objeciones' && <Objeciones />}
          {activeTab === 'tracker' && <Tracker prospects={prospects} onProspectsChange={loadProspects} user={user} />}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
