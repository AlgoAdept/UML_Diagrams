import { PricingStrategy } from './Strategy';

export class NoDiscountStrategy implements PricingStrategy {
  calculate(amount: number) {
    return amount;
  }
}
