# Builder Pattern — Concept & Implementation

## Concept

Builder separates the construction of a complex object from its representation so that the same construction process can create different representations.

## Problem it solves

- Avoids telescoping constructors (many optional parameters).
- Makes object creation readable and step-by-step (fluent APIs).

## Structure

```mermaid
classDiagram
    class Meal { +add(item) +describe() }
    class MealBuilder { -meal: Meal +addBurger() +addFries() +addDrink() +build() }
    MealBuilder --> Meal
```

## Project implementation

- Files: [src/creational/builder/Meal.ts](src/creational/builder/Meal.ts), [src/creational/builder/MealBuilder.ts](src/creational/builder/MealBuilder.ts)

### Code walkthrough

- `Meal` stores `items: string[]` and exposes `add(item: string)` and `describe()`.
- `MealBuilder` holds `private meal: Meal` and initializes it in the constructor.
- Each builder method:
  - `addBurger()` adds `'Burger'`
  - `addFries()` adds `'Fries'`
  - `addDrink()` adds `'Drink'`
  - returns `this` so the methods can chain.
- `build()` returns the built `Meal`.

### Why this works

The UI can choose which meal parts to include, then `MealBuilder` assembles the meal step-by-step. This avoids a constructor with many optional arguments and keeps the creation logic in one place.

## When to use

- For objects that are assembled from many optional parts (reports, complex DTOs, UI component trees).

## Drawbacks

- Extra builder classes add more files; consider if simple constructors or factory methods suffice.
