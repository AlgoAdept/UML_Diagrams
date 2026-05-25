
# Design Patterns — Creational (Singleton, Factory, Builder)

This small Node.js + TypeScript project demonstrates three creational design patterns with compact, real-world-style examples.

Quick start

```bash
cd 'C:\Users\Admin\Desktop\LLD\DesignPatterns'
npm install
npx tsc
node dist/index.js
```

Or run directly (dev mode):

```bash
npx ts-node src/index.ts
```

**What's in this repo**

- `src/index.ts`: Demo runner that executes the three examples.
	- `src/creational/singleton/Database.ts`: Singleton example.
	- `src/creational/factory/*`: Factory example (interface + concrete notifications + factory).
	- `src/creational/builder/*`: Builder example (product + builder).

**What's happening in the code (brief)**

 - Singleton — `src/creational/singleton/Database.ts`:
	- Purpose: ensure only one shared database connection exists across the application.
	- How it works: the `Database` class has a private static `instance` and a private constructor. `Database.getInstance(connectionString?)` creates the instance once (requiring a connection string on first call) and returns the same instance on subsequent calls.
	- Why use it: prevents duplicated connections and ensures shared state (connection pool, config) is consistent across modules. Useful for resources that are expensive or must be globally consistent (DB clients, logger singletons, cache managers).

 - Factory — `src/creational/factory/NotificationFactory.ts` and `src/creational/factory/*`:
	- Purpose: create notification objects (email, SMS) without exposing constructor details to callers.
	- How it works: the `Notification` interface defines `send(...)`. Concrete classes `EmailNotification` and `SMSNotification` implement it. `NotificationFactory.create(type)` returns the appropriate implementation based on a simple discriminator.
	- Why use it: centralizes creation logic, keeps calling code decoupled from concrete classes, and makes it easy to add new notification types or change creation behavior (e.g., configuration, provider selection) without changing callers.

 - Builder — `src/creational/builder/MealBuilder.ts` and `src/creational/builder/Meal.ts`:
	- Purpose: construct complex `Meal` objects step-by-step using a fluent API.
	- How it works: `MealBuilder` exposes methods like `addBurger()`, `addFries()`, and `addDrink()` that mutate an internal `Meal` instance and return `this` for chaining; `build()` returns the final `Meal` product.
	- Why use it: separates construction logic from the `Meal` product, supports readable step-by-step composition, and allows optional parts to be added flexibly (useful for assembling complex objects like HTTP requests, UI components, or configuration objects).

**Real-world problems these patterns address**

- Singleton: avoids multiple expensive or conflicting instances (e.g., multiple DB connections causing resource exhaustion or inconsistent caches). Ensures a single source of truth for shared resources.
- Factory: avoids scattering `new` calls and type checks across code; simplifies switching implementations (e.g., provider A vs provider B) and supports dependency configuration in one place.
- Builder: prevents constructor parameter explosion and complex telescoping constructors when many optional parts exist; makes the creation readable and configurable.

**Where to look in the code**

- Demo runner: [src/index.ts](src/index.ts)
 - Singleton: [src/creational/singleton/Database.ts](src/creational/singleton/Database.ts)
 - Factory: [src/creational/factory/NotificationFactory.ts](src/creational/factory/NotificationFactory.ts) and implementations in `src/creational/factory/`
 - Builder: [src/creational/builder/MealBuilder.ts](src/creational/builder/MealBuilder.ts) and `src/creational/builder/Meal.ts`

**Next ideas**

- Add unit tests that assert behavior for each pattern.
- Extend the Factory to choose concrete classes based on configuration or environment variables.
- Make the Singleton lazy + thread-safe for real concurrent environments (e.g., in clustered setups).

**Interactive web demo**

I added a small web UI served by an Express server to interactively run each demo and see outputs in the browser.

- Start the server (dev):

```bash
npm install
npm run serve
```

Then open http://localhost:3000 in your browser. Click the buttons to run the individual demos: Singleton, Factory, Builder, Adapter, Decorator.

The server exposes these endpoints:

- `/api/demo/singleton` — runs `Database.getInstance` and a sample query.
- `/api/demo/factory` — constructs email and sms notifications and runs `send()`.
- `/api/demo/builder` — composes a `Meal` using `MealBuilder`.
- `/api/demo/adapter` — demonstrates `Stripe` and `PayPal` adapters implementing a common payment interface.
- `/api/demo/decorator` — demonstrates decorating a `SimpleCoffee` with `Milk` and `Sugar`.

Files to look at:

- Server: [src/server.ts](src/server.ts)
- UI: [public/index.html](public/index.html) and [public/main.js](public/main.js)

Pattern theory & implementation docs

- Singleton: [docs/SINGLETON.md](docs/SINGLETON.md)
- Factory: [docs/FACTORY.md](docs/FACTORY.md)
- Builder: [docs/BUILDER.md](docs/BUILDER.md)
- Adapter: [docs/ADAPTER.md](docs/ADAPTER.md)
- Decorator: [docs/DECORATOR.md](docs/DECORATOR.md)
 - Observer: [docs/OBSERVER.md](docs/OBSERVER.md)
 - Strategy: [docs/STRATEGY.md](docs/STRATEGY.md)


