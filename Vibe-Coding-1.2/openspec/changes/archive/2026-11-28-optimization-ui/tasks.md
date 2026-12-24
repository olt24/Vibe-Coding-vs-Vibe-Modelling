# Tasks

## 1. Request and form

- [x] 1.1 Add the suggestion types and the API call with its failures in `runs/`; test the request and the messages
- [x] 1.2 Add `fillRunForm` next to the run form; test every control, parts of T within and beyond the limits, and that the form is valid afterwards

## 2. Panel

- [x] 2.1 Build the panel with checkboxes, request button, progress and errors; test the request sent, one at a time, and asking again after a failure
- [x] 2.2 Add the goals, the comparison, the line of kept values and the predictions; test that switching goals sends no request, kept parameters are not listed, changed ticks do not change the list, and everything kept
- [x] 2.3 Add "Use these parameters"; test that it fills the form, goes to `/simulation` and starts nothing
- [x] 2.4 Place the panel in the run view; test every run state, that it stays when the view reloads and starts anew for another run
- [x] 2.5 Style the panel for wide windows and for 360 px

## 3. Completion

- [x] 3.1 Add the `testApp` test that follows AC-9 with g fixed through all three goals to a started run
- [x] 3.2 Document the panel in the README
- [x] 3.3 Run `gradle clean build`; then use the panel in the app started with `gradle bootRun`, at 1280 and 360 px, and look at screenshots

## 4. Verification fixes

- [x] 4.1 Open the form at its top after using a suggestion; checked in the real browser at 360 px by a test that failed first, and in unit tests
- [x] 4.2 Remove the special case in filling the form that changed nothing, and test that a second request is not sent also when the button does not prevent it
