import React, { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import NotificationBar from './components/NotificationBar';

const AppContent = () => {
  const { token, loading } = useContext(AuthContext);

  if (loading) {
    return <div style={{ color: '#fff', textAlign: 'center', marginTop: '100px' }}>Loading session...</div>;
  }

  return (
    <>
      <NotificationBar />
      {token ? <Dashboard /> : <AuthForm />}
    </>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
