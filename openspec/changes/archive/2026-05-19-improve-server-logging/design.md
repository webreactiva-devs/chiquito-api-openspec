## Context

`src/server.ts` starts the server and directly emits all console output for successful startup and port retry handling. This mixes operational flow with presentation details for log messages.

## Goals / Non-Goals

**Goals:**
- Make startup and retry log output more consistent.
- Reduce the coupling between startup flow and inline log message construction.
- Preserve the current runtime behavior of the server.

**Non-Goals:**
- Change the retry range or port selection strategy.
- Introduce a logging library.
- Modify the HTTP API or route behavior.

## Decisions

### Decision 1: Extract small logging helpers inside `src/server.ts`

Use small local helpers to format or emit startup-related logs instead of keeping multiple inline `console.log` calls inside the event handlers. This keeps the change minimal and easy to follow.

### Decision 2: Preserve startup behavior exactly

The change will only improve log structure and maintainability. The `listen` flow, `EADDRINUSE` retry behavior, and fatal error handling remain unchanged.
