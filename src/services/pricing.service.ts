import { OrderCalculator, OrderCalculationResult } from '../utilities/order-calculation';

export class PricingService {
  public static calculateOrderPrice(quantity: number, unitPrice: number, userTier: string): OrderCalculationResult {
    return OrderCalculator.computeOrder(quantity, unitPrice, userTier);
  }
}
