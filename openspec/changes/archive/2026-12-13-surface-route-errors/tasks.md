# Tasks

## 1. Content route errors

- [x] 1.1 Remove the `try/catch` from all five GET handlers in `src/routes/contentRoutes.ts` — verify: those handlers no longer catch errors, and `npx jest src/routes/contentRoutes.test.ts src/app.test.ts` passes
- [x] 1.2 Add a test that stubs one `ContentService` method to throw — verify: the test expects HTTP 500, body `{ success: false, error: "Internal server error" }`, a server log that includes the stack, and that the body omits the exception message
- [x] 1.3 Keep invalid content ids on the client-error path — verify: a request to `/api/content/invalid-uuid` still returns HTTP 400 with `success: false`

## 2. Integration verification

- [x] 2.1 Run the full test suite — verify: `npm test` exits 0

## Workflow follow-up

- Archive the change after the tasks are done and the specs are synced.
