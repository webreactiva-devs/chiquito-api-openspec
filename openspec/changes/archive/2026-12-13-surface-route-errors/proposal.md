# Proposal

## Why

Unexpected errors in the content routes are caught locally and returned as a generic 500. The exception is discarded, so the global handler in `src/app.ts` never logs the stack. Failures are invisible when diagnosing the API.

## What Changes

- Remove the `try/catch` blocks from the five GET handlers in `src/routes/contentRoutes.ts`.
- Let a thrown error reach the existing global error handler, which already logs `err.stack` and returns `{ success: false, error: "Internal server error" }` with status 500.
- Add a test that forces one service method to throw and checks that response.
- Leave validation middleware alone. Bad query strings and invalid UUIDs stay 400 responses.

## Capabilities

### New Capabilities

- `route-error-handling`: Unexpected errors from content routes are logged and returned as a generic 500 by the application error handler.

### Modified Capabilities

None. The project has no existing specs, and no current requirement is changing beyond the new capability above.

## Impact

- `src/routes/contentRoutes.ts`: drop the five local catch blocks.
- `src/app.ts`: no behavior change. It already owns the 500 response and the log.
- Route or app tests: one case that stubs a throw and asserts status 500 and the generic error body.
