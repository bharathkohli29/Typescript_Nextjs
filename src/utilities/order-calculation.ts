export interface OrderCalculationResult {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
}

export class OrderCalculator {
  public static calculateTieredPrice(qty: number, unitPrice: number, tier: string): number {
    if (qty <= 0 || unitPrice <= 0) return 0;
    let discountRate = 0;
    if (tier === 'VIP') {
      discountRate = qty >= 50 ? 0.25 : 0.15;
    } else if (tier === 'GOLD') {
      discountRate = qty >= 50 ? 0.15 : 0.05;
    } else {
      discountRate = qty >= 100 ? 0.10 : 0;
    }

    const subtotal = qty * unitPrice;
    const discount = subtotal * discountRate;
    return subtotal - discount;
  }

  public static calculateTax(amount: number, taxRate: number = 0.1): number {
    if (amount <= 0 || taxRate < 0) return 0;
    return Number((amount * taxRate).toFixed(2));
  }

  public static computeOrder(qty: number, unitPrice: number, tier: string): OrderCalculationResult {
    const subtotal = qty * unitPrice;
    const totalAfterDiscount = this.calculateTieredPrice(qty, unitPrice, tier);
    const discount = subtotal - totalAfterDiscount;
    const tax = this.calculateTax(totalAfterDiscount, 0.1);
    const total = totalAfterDiscount + tax;

    return {
      subtotal,
      discount,
      tax,
      total
    };
  }
}
