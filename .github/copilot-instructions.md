# Rules for this project

Playwright 1.66 with TypeScript. We test the demo shop on http://localhost:5173.
Requirements are in `docs/requirements`, test plans in `specs`, known bugs in `docs/bugs`.

## Repairing a test

- You may change a locator, a wait or test data.
- Never change an expected price, text or number to make a test green.
- Compare the failure with the requirement first. If the shop is wrong, do not repair the test:
  write a bug report in `docs/bugs`, add the annotation `bug` and `test.fail()`, and tell me.
- Never use `test.fixme()` or `test.skip()` without asking.
