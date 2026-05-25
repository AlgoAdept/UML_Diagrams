# Singleton Pattern — Concept & Implementation

## Concept

The Singleton pattern ensures a class has only one instance and provides a global point of access to it.

## Problem it solves

- Prevents multiple instances of expensive or stateful resources (database connections, caches, logging).
- Provides a single, consistent instance throughout an application.

## Structure

```mermaid
classDiagram
    class Database {
      -instance: Database
      -connectionString: string
      -constructor(connectionString: string)
      +getInstance(connectionString?: string): Database
      +query(sql: string): string
    }
```

## Project implementation

 - File: [src/creational/singleton/Database.ts](src/creational/singleton/Database.ts)

The `Database` class in this project uses a private static `instance` and a private constructor.

### Code walkthrough

- `private static instance: Database | null = null;`
  - Holds the single instance of `Database`.
- `private constructor(connectionString: string)`
  - Prevents external code from calling `new Database(...)` directly.
- `static getInstance(connectionString?: string)`
  - Creates the first instance when `instance` is null.
  - Requires a `connectionString` on first call.
  - Returns the existing instance on subsequent calls.
- `query(sql: string)`
  - Simulates using the shared connection.

### Why this works

When the UI or demo calls `Database.getInstance('postgres://...')`, that first call stores the instance. A second call to `Database.getInstance()` returns the same object, so `db1 === db2` is true.

Example usage in the demo runner: [src/index.ts](src/index.ts)

## When to use

- Shared resources that must be unique (DB clients, process-wide caches, configuration managers).

## Drawbacks

- Can introduce hidden global state; testability can be harder unless the singleton offers test hooks or is wrapped by a factory for injection.
