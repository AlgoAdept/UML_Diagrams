"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MealBuilder = void 0;
const Meal_1 = require("./Meal");
class MealBuilder {
    constructor() {
        this.meal = new Meal_1.Meal();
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
exports.MealBuilder = MealBuilder;
