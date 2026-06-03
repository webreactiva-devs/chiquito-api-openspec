# server-startup-logging Specification

## Purpose
TBD - created by archiving change improve-server-logging. Update Purpose after archive.
## Requirements
### Requirement: Server startup logging is consistent

The server MUST emit startup and port-retry logs in a consistent, maintainable format while preserving the current startup behavior.

#### Scenario: Server starts successfully

- **WHEN** the server begins listening on an available port
- **THEN** it emits the startup information in a consistent format
- **AND** the startup output includes the active local URL

#### Scenario: Configured port is already in use

- **WHEN** the server fails to bind because the selected port is already in use
- **THEN** it logs that the port is unavailable
- **AND** it retries with the next port while the retry range remains available

