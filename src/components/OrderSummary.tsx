import React from 'react';
import { PricingService } from '../services/pricing.service';

export const OrderSummary: React.FC = () => {
  const calculation = PricingService.calculateOrderPrice(60, 100, 'VIP');

  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
      <h3>Order Pricing Summary (VIP Tier)</h3>
      <p>Subtotal: ${calculation.subtotal}</p>
      <p>Discount: -${calculation.discount}</p>
      <p>Tax: ${calculation.tax}</p>
      <p><strong>Total: ${calculation.total}</strong></p>
    </div>
  );
};
