# Design

## Context

See proposal.md for why this change exists. Five GET handlers in `src/routes/contentRoutes.ts` catch exceptions and send HTTP 500 without logging. `src/app.ts` already registers a four-argument error middleware after the 404 handler. That middleware logs `err.stack` and returns `{ success: false, error: "Internal server error" }`. Express 5 forwards a synchronous throw from a route to that middleware. Validation middleware responds 400 itself and does not call `next(err)`.

## Goals / Non-Goals

**Goals:**

- One handler owns unexpected 500 responses for content routes.
- The exception stack is logged.
- The client-facing 500 body stays the same.
- A non-UUID content id still returns 400.

**Non-Goals:**

- Changing the 500 JSON shape or adding error codes.
- Logging validation failures.
- Introducing an external error reporter.

## Decisions

### Decision 1: Delete the route try/catch blocks

Remove the `try/catch` from all five GET handlers so a throw reaches the existing error middleware.

Alternative considered: keep each catch and add `console.error` inside it. That duplicates the response and the log in five places, and the global handler still never runs. One middleware is easier to test and harder to drift from.

### Decision 2: Lock the path with one thrown-service test

`ContentService` is constructed at module load, and its methods are called on that instance. Spying on `ContentService.prototype` before the request still intercepts the call. One test can stub a single method to throw, request that route, and assert status 500, the generic JSON body, and that `console.error` received the stack. The other four handlers share the same structure, so they do not each need a copy of the test.

### Decision 3: Leave validation middleware unchanged

`validateUuidParam` and `validateQuery` already send 400 for invalid input. This change does not route those failures through the 500 handler.

## Risks / Trade-offs

- [A handler sends a response and then throws] → The current handlers either finish the response or throw before writing. Do not add a write-then-throw path.
- [The error middleware is registered in the wrong order] → It already sits after the routes and the 404 handler. Leave that order alone.
- [Stack traces can contain request details later] → The HTTP body stays generic. The log stays on the server.

## Migration Plan

No data migration. Deploy is this code change. Rollback is restoring the local `try/catch` blocks.
