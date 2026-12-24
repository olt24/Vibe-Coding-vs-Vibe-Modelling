## 1. Restore defaults

- [x] 1.1 Add the defaults as one constant and the "Restore defaults" button on the simulation view; verify with a Karma test that changes every field, also to invalid and empty values, and finds every default again, with no HTTP request, also during a run

## 2. Notice of an ended run

- [x] 2.1 Add the notices to the app shell; verify with Karma tests of every route, no navigation by itself, staying across views, opening and dismissing one of two, an ID announced twice and no notice without `runEnded`

## 3. Whole system

- [x] 3.1 Add the `testApp` test that stops a run from `/`, sees the offer and opens the correct results with it, with a run that ends at T seen on another view, and with the notice on a long and a narrow page; verify that it passes and fails without the notices
- [x] 3.2 Describe both actions in `README.md`; verify against the running application
- [x] 3.3 Run `gradle clean build`, then look at both in `gradle bootRun` in a browser; verify by screenshots that nothing overlaps or is cut off

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
