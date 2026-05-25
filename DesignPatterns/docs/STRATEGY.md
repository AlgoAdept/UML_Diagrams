# Strategy Pattern — Concept & Implementation

## Concept

Strategy defines a family of algorithms, encapsulates each one, and makes them interchangeable. Strategy lets the algorithm vary independently from clients that use it.

## Project files

- `src/behavioral/strategy/Strategy.ts`
- `src/behavioral/strategy/NoDiscountStrategy.ts`
- `src/behavioral/strategy/PercentageDiscountStrategy.ts`
- `src/behavioral/strategy/FixedDiscountStrategy.ts`
- Demo endpoint: `/api/demo/strategy`

## Code walkthrough

- `PricingStrategy` interface defines `calculate(amount, value?)`.
- `NoDiscountStrategy` returns the original amount.
- `PercentageDiscountStrategy` subtracts a percentage (default 10%).
- `FixedDiscountStrategy` subtracts a fixed value (default 5) but never below 0.
- Server `src/server.ts` picks the strategy based on query param and returns the final price.

## When to use

 - When multiple algorithms exist for the same task and clients should be able to switch them (pricing rules, routing strategies, compression algorithms).

## Structure

- Class diagram (high level):

```mermaid
classDiagram
	class PricingContext {
		-strategy
		+setStrategy(strategy)
		+execute(amount, value)
	}
	class Strategy {
		+calculate(amount, value)
	}
	class NoDiscountStrategy {
		+calculate(amount)
	}
	class PercentageDiscountStrategy {
		+calculate(amount, percent)
	}
	class FixedDiscountStrategy {
		+calculate(amount, value)
	}

	PricingContext --> Strategy : uses
	Strategy <|-- NoDiscountStrategy
	Strategy <|-- PercentageDiscountStrategy
	Strategy <|-- FixedDiscountStrategy
```

- Relevant files:

- Strategy interface: [src/behavioral/strategy/Strategy.ts](src/behavioral/strategy/Strategy.ts)
- Concrete strategies: [src/behavioral/strategy/NoDiscountStrategy.ts](src/behavioral/strategy/NoDiscountStrategy.ts), [src/behavioral/strategy/PercentageDiscountStrategy.ts](src/behavioral/strategy/PercentageDiscountStrategy.ts), [src/behavioral/strategy/FixedDiscountStrategy.ts](src/behavioral/strategy/FixedDiscountStrategy.ts)

***
