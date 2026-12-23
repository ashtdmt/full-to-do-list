import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const NotificationBar = () => {
  const { notification } = useContext(AuthContext);
  if (!notification) return null;

  const bg = notification.type === 'error' ? '#ef4444' : notification.type === 'success' ? '#10b981' : '#3b82f6';
  return (
    <div style={{ position: 'fixed', top: '16px', right: '16px', backgroundColor: bg, color: '#fff', padding: '12px 20px', borderRadius: '8px', zIndex: 1000, fontSize: '14px' }}>
      {notification.message}
    </div>
  );
};

export default NotificationBar;
