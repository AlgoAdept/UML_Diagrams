# Decorator Pattern — Concept & Implementation

## Concept

Decorator attaches additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality.

## Problem it solves

- Adds behaviors to objects without changing their class; allows combinations of behaviors at runtime.

## Structure

```mermaid
classDiagram
    class Beverage {
      +getDescription()
      +cost()
    }
    class SimpleCoffee
    class MilkDecorator
    class SugarDecorator
    SimpleCoffee --|> Beverage
    MilkDecorator --|> Beverage
    SugarDecorator --|> Beverage
    MilkDecorator --> Beverage
    SugarDecorator --> Beverage
```

## Project implementation

- Files: [src/structural/decorator/Beverage.ts](src/structural/decorator/Beverage.ts), [src/structural/decorator/SimpleCoffee.ts](src/structural/decorator/SimpleCoffee.ts), [src/structural/decorator/MilkDecorator.ts](src/structural/decorator/MilkDecorator.ts), [src/structural/decorator/SugarDecorator.ts](src/structural/decorator/SugarDecorator.ts)

### Code walkthrough

- `Beverage` defines two methods: `getDescription(): string` and `cost(): number`.
- `SimpleCoffee` returns a base description and base cost.
- `MilkDecorator` wraps a `Beverage` and adds `', Milk'` to the description and `0.5` to the cost.
- `SugarDecorator` wraps a `Beverage` and adds `', Sugar'` to the description and `0.25` to the cost.
- In the UI demo, you can apply milk and sugar dynamically and the final object returns the composed description and total cost.

### Why this works

Each decorator implements `Beverage`, so decorators and base beverages can be used interchangeably. This makes it easy to layer features without subclassing every combination of options.

## When to use

- When you need to mix-and-match features at runtime without creating an explosion of subclasses.
