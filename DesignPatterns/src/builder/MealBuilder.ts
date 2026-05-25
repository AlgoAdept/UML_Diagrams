import { Meal } from './Meal';

export class MealBuilder {
  private meal: Meal;

  constructor() {
    this.meal = new Meal();
  }

  addBurger() {
    this.meal.add('Burger');
    return this;
  }

  addFries() {
    this.meal.add('Fries');
    return this;
  }

  addDrink() {
    this.meal.add('Drink');
    return this;
  }

  build() {
    return this.meal;
  }
}
