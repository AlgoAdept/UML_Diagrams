import { Beverage } from './Beverage';

export class SimpleCoffee implements Beverage {
  getDescription(): string {
    return 'Simple coffee';
  }
  cost(): number {
    return 2.0;
  }
}
