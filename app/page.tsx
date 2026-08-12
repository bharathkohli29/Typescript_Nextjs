import React from 'react';
import { ProductList } from '../src/components/ProductList';
import { OrderSummary } from '../src/components/OrderSummary';

export default function HomePage() {
  return (
    <div>
      <h1>Enterprise Next.js Portal</h1>
      <p>Built strictly with TypeScript 5.4.5 and Next.js 14 App Router.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <ProductList />
        <OrderSummary />
      </div>
    </div>
  );
}
