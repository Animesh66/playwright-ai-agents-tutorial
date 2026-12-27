# Review checklist for tests from an AI agent

- [ ] Every rule of the requirement has a test, or the plan says why not.
- [ ] Every test checks something that is important for the customer.
- [ ] I broke the expected value once, and the test got red.
- [ ] No expected value was changed by the healer.
- [ ] Every `test.fail()` has a bug report.
- [ ] No fixed waits, no skipped tests, no `test.only`.
- [ ] Locators use roles, labels or visible text, and they are in `pages`.
- [ ] No password, token or real customer data in the changes.
- [ ] No new package that I do not know.
- [ ] I can explain every line.
