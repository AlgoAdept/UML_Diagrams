# Adapter Pattern — Concept & Implementation

## Concept

Adapter converts the interface of a class into another interface clients expect. It allows classes to work together that couldn't otherwise because of incompatible interfaces.

## Problem it solves

- Integrates third-party libraries or legacy code with application-specific interfaces.

## Structure

```mermaid
classDiagram
    class PaymentProcessor { +pay(amount) }
    class StripeGateway { +makeCharge(amountCents) }
    class PayPalGateway { +sendPayment(payload) }
    class StripeAdapter { +pay(amount) }
    class PayPalAdapter { +pay(amount) }
    StripeAdapter --|> PaymentProcessor
    PayPalAdapter --|> PaymentProcessor
```

## Project implementation

- Files: [src/structural/adapter/PaymentProcessor.ts](src/structural/adapter/PaymentProcessor.ts), [src/structural/adapter/StripeGateway.ts](src/structural/adapter/StripeGateway.ts), [src/structural/adapter/PayPalGateway.ts](src/structural/adapter/PayPalGateway.ts), [src/structural/adapter/StripeAdapter.ts](src/structural/adapter/StripeAdapter.ts), [src/structural/adapter/PayPalAdapter.ts](src/structural/adapter/PayPalAdapter.ts)

### Code walkthrough

- `PaymentProcessor` defines `pay(amount: number): string`.
- `StripeGateway` exposes `makeCharge(amountCents: number)`.
- `PayPalGateway` exposes `sendPayment(payload: { amount: number; currency: string })`.
- `StripeAdapter` converts `pay(amount)` into `makeCharge(amount * 100)`.
- `PayPalAdapter` converts `pay(amount)` into `sendPayment({ amount, currency: 'USD' })`.

### Why this works

The UI/demo only calls `pay(amount)` on the adapter. The adapter hides the provider-specific method names and parameter formats. This is exactly how a real app can support multiple payment SDKs behind a single interface.

## When to use

- When you need to unify multiple provider SDKs or legacy interfaces behind a single, testable abstraction.
