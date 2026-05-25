import { Beverage } from './Beverage';

export class MilkDecorator implements Beverage {
  private beverage: Beverage;

  constructor(beverage: Beverage) {
    this.beverage = beverage;
  }

  getDescription(): string {
    return this.beverage.getDescription() + ', Milk';
  }

  cost(): number {
    return this.beverage.cost() + 0.5;
  }
}
