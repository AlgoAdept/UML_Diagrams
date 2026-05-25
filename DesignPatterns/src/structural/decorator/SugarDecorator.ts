import { Beverage } from './Beverage';

export class SugarDecorator implements Beverage {
  private beverage: Beverage;

  constructor(beverage: Beverage) {
    this.beverage = beverage;
  }

  getDescription(): string {
    return this.beverage.getDescription() + ', Sugar';
  }

  cost(): number {
    return this.beverage.cost() + 0.25;
  }
}
