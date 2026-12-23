import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
      {[1, 2, 3].map((n) => (
        <div key={n} style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '12px', opacity: 0.6 }}>
          <div style={{ height: '20px', backgroundColor: '#334155', borderRadius: '4px', marginBottom: '12px', width: '60%' }}></div>
          <div style={{ height: '14px', backgroundColor: '#334155', borderRadius: '4px', marginBottom: '8px', width: '90%' }}></div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
