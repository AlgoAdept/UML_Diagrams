import { PricingStrategy } from './Strategy';

export class PercentageDiscountStrategy implements PricingStrategy {
  calculate(amount: number, percent = 10) {
    return amount - (amount * percent) / 100;
  }
}
