# route-error-handling Specification

## Purpose

Defines how the API reports and records unexpected failures on content requests, without changing the response for invalid client input.

## Requirements

### Requirement: Unexpected content failures return a generic error
The API SHALL respond to an unexpected failure while handling a content request with HTTP 500 and a JSON body of `{ "success": false, "error": "Internal server error" }`. The body MUST NOT include the exception message or stack.

#### Scenario: Content request throws
- **WHEN** a content request causes an unexpected exception
- **THEN** the response status is 500
- **AND** the JSON body is `{ "success": false, "error": "Internal server error" }`
- **AND** the body does not contain the exception message

### Requirement: Unexpected content failures are recorded
The system SHALL record the exception stack when a content request fails unexpectedly.

#### Scenario: Thrown error is logged
- **WHEN** a content request causes an unexpected exception
- **THEN** the server log includes that exception's stack

### Requirement: Invalid content ids stay client errors
The API SHALL respond to a content request whose id is not a UUID with HTTP 400. It MUST NOT treat that request as an unexpected server failure.

#### Scenario: Non-UUID content id
- **WHEN** a client requests content by an id that is not a UUID
- **THEN** the response status is 400
- **AND** the JSON body has `success` set to false
