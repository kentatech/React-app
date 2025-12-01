import React, { useEffect, useState } from 'react';

const OnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div
      style={{
        padding: '1rem',
        backgroundColor: isOnline ? '#d4edda' : '#f8d7da',
        color: isOnline ? '#155724' : '#721c24',
        border: '1px solid',
        borderColor: isOnline ? '#c3e6cb' : '#f5c6cb',
        borderRadius: '5px',
        textAlign: 'center',
        fontWeight: 'bold',
      }}
    >
      {isOnline ? '✅ You are online' : '⚠️ You are offline'}
    </div>
  );
};

export default OnlineStatus;