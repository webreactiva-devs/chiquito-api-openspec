## Why

The server startup flow mixes connection logic with inline console output, which makes operational messages harder to maintain and evolve.

This change improves startup logging structure without changing how the server binds ports or retries when a port is already in use.

## What Changes

- Clarify and centralize startup log output in the server entrypoint.
- Keep the existing startup information visible for local development.
- Preserve the current retry behavior when the configured port is already in use.

## Capabilities

### New Capabilities
- `server-startup-logging`: Provide consistent and maintainable startup and port-retry log output.

### Modified Capabilities

## Impact

- `src/server.ts`: reorganize startup and retry logging.
- Server startup output in local development: formatting and message structure may change while preserving intent.
