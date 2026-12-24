## 1. Backend

- [x] 1.1 Add `Timeline` with the seeded generator, the points, the scores and the best two hours
- [x] 1.2 Add `GET /api/schedules/timeline` with the clock's month and a 400 for a missing or unknown machine
- [x] 1.3 JUnit tests: point counts (28 to 31 days), value ranges, equal output on repeated calls, different machines differ, best hours between 00:00 and 05:59 for all six machines in every month, the ties, the endpoint

## 2. Frontend

- [x] 2.1 Add the timeline and best-hour types and a chart helper with tests
- [x] 2.2 Build the view: machine picker, chart, the two hours with "Apply", drafts, read-only schedules
- [x] 2.3 Karma tests of the view: picking, applying, no write request, drafts gone after destroying the view
- [x] 2.4 Playwright test: apply a suggestion, see the draft, `GET /api/schedules` unchanged

## 3. Finish

- [x] 3.1 Describe the endpoint and the view in README.md
- [x] 3.2 Run `gradle build` and `gradle testApp`, then check AC-16 for each machine in a browser
