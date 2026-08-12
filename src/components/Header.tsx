import React from 'react';

export const Header: React.FC = () => {
  return (
    <header style={{ padding: '1rem', backgroundColor: '#111827', color: '#fff' }}>
      <h2>Next.js Monolithic Portal (TS 5.4.5)</h2>
      <nav style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
        <a href="/" style={{ color: '#60a5fa' }}>Dashboard</a>
        <a href="/products" style={{ color: '#60a5fa' }}>Products</a>
        <a href="/orders" style={{ color: '#60a5fa' }}>Orders</a>
        <a href="/api/health" style={{ color: '#34d399' }}>Health Check</a>
      </nav>
    </header>
  );
};
