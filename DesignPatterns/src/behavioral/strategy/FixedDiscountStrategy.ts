import { PricingStrategy } from './Strategy';

export class FixedDiscountStrategy implements PricingStrategy {
  calculate(amount: number, discount = 5) {
    return Math.max(0, amount - discount);
  }
}
