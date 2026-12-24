# Tasks

## 1. Panel

- [x] 1.1 Let the simulation form take over a parameter set; verify with Karma that every field holds it, that the form is valid and sends the same set, that parts within range stay as they are, and that parts out of range become the same T
- [x] 1.2 Add the request to the runs API and the panel with its checkboxes, button, progress and errors; verify with Karma the body sent for no ticks and for ticks, one request while one is under way, and the backend's message with a second try after a failure
- [x] 1.3 Show the goals, the current and suggested values, the predictions and the warning; verify with Karma that switching goals makes no HTTP call, that fixed parameters are not listed also after the ticks change, the case with everything fixed, and the warning
- [x] 1.4 Add "Use these parameters" and show the panel in the run view; verify with Karma that the form holds the suggestion and `/simulation` opens with no start request, that the panel is there for ended, active and interrupted runs and not for an unknown one, and that its state stays when the view loads again and is gone for another run

## 2. Whole system

- [x] 2.1 Add the browser test for AC-9: request with g fixed, switch all three goals with one request in all, use a suggestion, find its values in the form, start a run from it and compare the active run's parameters; also no sideways scrolling in a narrow window; verify that it passes
- [x] 2.2 Describe the panel in the README and remove that the UI does not offer suggestions yet; verify it against the running application
- [x] 2.3 Run `gradle build`; start with `gradle bootRun` and walk through requesting, choosing and using a suggestion in a browser, also in a narrow window; verify that nothing of the backend changed
