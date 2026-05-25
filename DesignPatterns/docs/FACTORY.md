# Factory Pattern — Concept & Implementation

## Concept

The Factory pattern provides an interface for creating objects in a superclass, but allows subclasses or factory classes to alter the type of objects that will be created.

## Problem it solves

- Decouples client code from concrete implementations.
- Centralizes creation logic (makes it easier to configure or swap concrete products).

## Structure

```mermaid
classDiagram
    class Notification { +send(recipient, message) }
    class EmailNotification
    class SMSNotification
    class NotificationFactory { +create(type): Notification }
    NotificationFactory --|> Notification
    EmailNotification --|> Notification
    SMSNotification --|> Notification
```

## Project implementation

- Files: [src/factory/Notification.ts](src/factory/Notification.ts), [src/factory/EmailNotification.ts](src/factory/EmailNotification.ts), [src/factory/SMSNotification.ts](src/factory/SMSNotification.ts), [src/factory/NotificationFactory.ts](src/factory/NotificationFactory.ts)

### Code walkthrough

- `Notification` interface declares `send(recipient: string, message: string): string`.
- `EmailNotification` implements `Notification` and builds an email-style response string.
- `SMSNotification` implements `Notification` and builds an SMS-style response string.
- `NotificationFactory.create(type)` uses a switch to return the correct object:
  - `'email'` → `new EmailNotification()`
  - `'sms'` → `new SMSNotification()`

### Why this works

Client code only depends on `Notification`, not the concrete classes. If the UI asks for a factory demo, it supplies the selected type and the factory returns the right implementation.

The server endpoint `src/server.ts` also uses this factory to support interactive inputs from the UI.

## When to use

- When object creation requires configuration or may change depending on input or environment (e.g., provider selection).

## Drawbacks

- Overhead of an extra layer of indirection; factories can become large if many types are supported.
