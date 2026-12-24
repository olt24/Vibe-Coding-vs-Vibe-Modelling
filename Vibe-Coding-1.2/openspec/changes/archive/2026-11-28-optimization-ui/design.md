# Design

## Context

`RunDetailComponent` shows a run and loads it again when runs start or end or the connection returns, keeping the same elements. The simulation form lives in `RunFormService`, which outlives the views, so filling it from another view is enough. The form has narrower limits for the parts of T than the API (PLAN.md I-12): a run started through the API may have, say, 600 minutes and no hours. `POST /api/runs/{id}/optimize` answers with the three suggestions at once.

## Goals / Non-Goals

**Goals:** the comparison always matches the request it came from; a copied suggestion can always be started.

**Non-Goals:** keeping suggestions after leaving the run view; starting a run from the panel; changes to the backend; PER-5 (step 21); the notice at the end of a run (step 19).

## Decisions

**A component of its own** in `runs/`, `OptimizationPanelComponent`, given the run. `RunDetailComponent` places it after the parameters, before the results: below six charts it would be easy to miss. While the same run is loaded again, the element and so its ticks and suggestions stay. While another run loads, the view shows nothing of the old one, which removes the panel, so nothing of one run can be shown at another; a request under way is cancelled with it.

**State in one place.** The component keeps the ticks, the request under way, the failure, and the answer together with the kept values that were sent. The list is made from the answer and those, never from the current ticks. When they differ, nothing is cleared; the line naming what was kept says what the list belongs to. A new request replaces the answer when it succeeds and removes the old one when it starts, so that a failure is not shown next to suggestions it does not belong to. The selected goal stays across requests.

**Controls.** Angular Material checkboxes and a radio group, with "most packages per hour" selected at first so that a suggestion is visible at once. While computing, a spinner with text in a live region; a failure as an alert, described as the other requests describe theirs.

**Predictions** are shown although the SRS asks only for the parameters: without them a user cannot tell what a goal's suggestion promises. They are named predictions from similar stored runs.

**Filling the form** is a function next to the form's definition, `fillRunForm(form, parameters)`, which sets every control. It writes T's total as days, hours below 24 and minutes below 60. There is only one such way to write a duration of up to 365 days, so parts within the form's limits come out as they were, and others, such as 600 minutes, within them. A special case that copies accepted parts would change nothing. s, g and m have the same limits in both places.

**No run started.** The action fills the form and navigates. Starting stays with the form's button.

**From the top.** The router keeps the scroll position across views, and the button is far down the run's page: on a phone the form would open partway down. Once the navigation has happened, the panel scrolls to the top. Alternative: scroll restoration for the whole router, which would change how every other link behaves.

## Risks / Trade-offs

- [Suggestions are lost on leaving the view, and asking again gives other random ones] → not required to be kept; the seed of step 20 does not change this.
- [A tick changed after the answer could suggest it applies] → the kept values of the list are named above it.
- [Checkbox and radio button enlarge the first load] → checked against the 1 MB budget of the build.
