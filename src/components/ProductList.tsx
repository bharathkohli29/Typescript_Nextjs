import React from 'react';
import { ProductService } from '../services/product.service';

export const ProductList: React.FC = () => {
  const products = ProductService.getProducts();

  return (
    <div style={{ padding: '1rem' }}>
      <h3>Product Catalog</h3>
      <ul>
        {products.map(p => (
          <li key={p.id} style={{ marginBottom: '0.5rem' }}>
            <strong>{p.name}</strong> - ${p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
};
