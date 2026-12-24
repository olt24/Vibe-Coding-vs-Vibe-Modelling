# Tasks

## 1. Defaults

- [x] 1.1 Add the one button that restores the defaults of Table 3.2; verify with Karma that after changing every field, also to disallowed and empty values, one press restores each default, leaves the form valid, updates the durations and sends no request

## 2. Offer

- [x] 2.1 Add the offers to the application shell; verify with Karma: a `runEnded` message gives an offer linking to its run, on several routes and without navigating; it stays over time, across views and further runs; two ends give two offers; opening one navigates there and removes only it; dismissing removes only it; a run status alone gives none

## 3. Whole system

- [x] 3.1 Add the browser test: on `/`, a run is stopped, the offer appears, the user stays on `/`, and the offer opens that run's results; also a run that ends at T offers itself in a second tab on another route; verify that it and all other browser tests pass
- [x] 3.2 Describe both actions in the README; verify it against the running application
- [x] 3.3 Run `gradle build`; start with `gradle bootRun` and walk through both actions in a browser, also in a narrow window; verify that nothing of the backend changed
