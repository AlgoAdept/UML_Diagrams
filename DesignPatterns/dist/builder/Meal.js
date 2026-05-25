"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Meal = void 0;
class Meal {
    constructor() {
        this.items = [];
    }
    add(item) {
        this.items.push(item);
    }
    describe() {
        return `Meal with: ${this.items.join(', ')}`;
    }
}
exports.Meal = Meal;
