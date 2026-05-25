# Observer Pattern — Concept & Implementation

## Concept

Observer defines a one-to-many dependency so that when one object changes state, its dependents are notified automatically.

## Project files

- `src/behavioral/observer/Subject.ts`
- `src/behavioral/observer/ConsoleObserver.ts`
- Demo endpoint: `/api/demo/observer`

## Code walkthrough

- `Subject` keeps a list of `Observer` objects and exposes `subscribe`, `unsubscribe`, and `notify(message)`.
- `ConsoleObserver` implements `update(msg)` returning a string confirmation.
- Server `src/server.ts` creates `n` observers, subscribes them, then calls `notify(message)` and returns all observer responses.

## When to use

 - Event systems, UI change notifications, or any publish/subscribe scenarios where multiple listeners respond to events.

## Structure

- Class diagram (high level):

```mermaid
classDiagram
	class Subject {
		+subscribe(observer)
		+unsubscribe(observer)
		+notify(message)
	}
	class Observer {
		+update(message)
	}
	class ConsoleObserver {
		+update(message)
	}

	Subject "1" --> "*" Observer : maintains
	Observer <|-- ConsoleObserver
```

- Relevant files:

- Subject implementation: [src/behavioral/observer/Subject.ts](src/behavioral/observer/Subject.ts)
- Observer example: [src/behavioral/observer/ConsoleObserver.ts](src/behavioral/observer/ConsoleObserver.ts)

***
