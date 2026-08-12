import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { OrderCalculator } from '../../src/utilities/order-calculation';

describe('fast-check property test suite', () => {
  it('should verify tiered price bounds', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 100 }), fc.integer({ min: 1, max: 500 }), (qty, price) => {
        const tieredPrice = OrderCalculator.calculateTieredPrice(qty, price, 'VIP');
        return tieredPrice >= 0 && tieredPrice <= qty * price;
      })
    );
  });
});
