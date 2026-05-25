export interface PricingStrategy {
  calculate(amount: number, value?: number): number;
}
