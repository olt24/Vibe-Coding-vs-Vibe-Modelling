# Design

## Context

`SyntheticRuns`, a test class of step 17, inserts any number of complete runs. The browser tests are in their own source set, which sees the application's classes but not the backend's test classes. The backend's test resources hold a placeholder page that the application would serve instead of the UI. The routes other than `/` are already loaded when first opened, Plotly is loaded only for views with charts, and responses are not compressed. A measurement with 20,000 synthetic runs and one of 365 days with 525,600 package records, on the development machine, found every view usable within 1.2 s; the slowest was the year-long run, whose data takes about 0.8 s to read. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- The performance test fails when a view becomes slow or stops reacting, not only when it shows nothing.

**Non-Goals:**
- Optimizing what already meets the requirement: PLAN.md asks to fix what fails.
- Times over a slow network. The test, like the requirement's other measurements, runs on one host.

## Decisions

### Fixture
`SyntheticRuns` gets a method that adds one run of 365 days with 525,600 package records, its series at their longest (8,760 hours, 300 minutes), written like the others. The records are made by the database itself in one statement.

### Classes without resources
The browser tests' classpath gets the compiled classes of the backend tests and not their resources, so that the placeholder page can never stand in for the UI.

### Seeding and starting
The performance test fills a database file in a temporary directory and closes it while it prepares the application's settings, before the application starts. So the application opens a file it has not written, with nothing of the runs cached. It keeps the other browser tests' watching for errors and foreign requests.

### What "usable" means
Each view is opened in a browser context of its own, so nothing is cached. The time runs from the start of the navigation until the main content is visible and one thing the user can do there has had its effect: opening a machine's details, typing a value, following a link, or ticking a box of the optimization panel. A view that has drawn but does not react does not pass. Each time is printed.

### The path of USE-1
The test finds every control by the text a user sees, never by a style class or an element name.

### Where the hint is
Under the heading of the simulation view, above the form, so that it is read before anything is started.

### The check with a person
It is a task of this change that only that observation completes. No automated test stands in for it.

## Risks / Trade-offs

- [Times depend on the machine, and the CI command leaves the browser tests out] → the test prints every time, so the margin is visible where it runs.
- [Charts need about 3.5 MB of uncompressed script, which a slow network would feel] → on one host it is within the limit by far; compression is one of the fixes PLAN.md names if a view should ever fail.
