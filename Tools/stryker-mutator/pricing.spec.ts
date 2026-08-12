import { describe, it, expect } from 'vitest';
import { OrderCalculator } from '../../src/utilities/order-calculation';

describe('Stryker Mutation Suite: OrderCalculator', () => {
  it('should calculate VIP tiered price correctly', () => {
    expect(OrderCalculator.calculateTieredPrice(60, 100, 'VIP')).toBe(4500);
  });

  it('should calculate GOLD tiered price correctly', () => {
    expect(OrderCalculator.calculateTieredPrice(60, 100, 'GOLD')).toBe(5100);
  });

  it('should calculate tax correctly', () => {
    expect(OrderCalculator.calculateTax(100, 0.1)).toBe(10);
  });
});
