## 1. Panel

- [x] 1.1 Add the optimization request to the service of stored runs and `use(parameters)` to the form's service; verify with Karma tests of the request sent and of a form that held other, also invalid, values
- [x] 1.2 Add the panel to the run view with its boxes, request, progress and failures; verify with Karma tests of what is sent, one request at a time, the messages, a reload of the run keeping the panel's state and another run starting afresh
- [x] 1.3 Show the selected goal's values and predictions; verify with Karma tests that switching goals makes no HTTP call, that kept parameters are not listed, also after boxes are changed, and that all kept is said
- [x] 1.4 Add "Use these parameters"; verify with a Karma test that the form holds the suggestion, `/simulation` is shown and no HTTP request is made

## 2. Whole system

- [x] 2.1 Add the `testApp` test following AC-9 with g fixed through all three goals, a copy, the form's values and a started run, also at a width of 390 px; verify that it passes and that it fails without the copy
- [x] 2.2 Describe the panel in `README.md`; verify against the running application
- [x] 2.3 Run `gradle clean build`, then look at the panel in `gradle bootRun` in a browser, wide and narrow; verify by screenshots that nothing overlaps or is cut off

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
