# Design

## Context

`RunViewComponent` loads a run, loads it again when a run starts or ends, and keeps what it has while doing so; for another ID it starts over with nothing. `SimulationFormService` lives as long as the application and holds the form of `/simulation`, which allows days 0–365, hours 0–23 and minutes 0–59. The API takes any non-negative parts that add up to 1–525,600 minutes, so a stored run can have parts the form does not allow. `POST /api/runs/{id}/optimize` is as the `run-optimization` spec says. PLAN.md I-21 is binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- What is shown always belongs together: the suggestions with the fixed set they were computed with.
- No request except the one the user asks for.

**Non-Goals:**
- Any change to how suggestions are computed.
- The notice that offers a run's results when it ends (step 19).

## Decisions

### One component for the panel
`app-run-optimization` takes the run as its input and holds its own state in signals: the ticks, whether a request is under way, the last failure, the last answer and the chosen goal. The run view shows it between the parameters and the results, so that it is not below six charts. As the view keeps its data while loading again, the component stays, and with it its state; for another run the view first has no data, so a new component is made.
Alternative: a service that keeps the state per run — rejected: nothing asks for suggestions to outlive the view.

### The answer remembers the fixed set
The ticks are read once, when the request is sent, and kept with the answer. The listed parameters follow from that kept set, never from the checkboxes.

### Controls
Material checkboxes for what to keep and a Material radio group for the goal. Radio buttons wrap in a narrow window, which a button toggle group does not.

### Copying into the form
The form service gets a method that takes a parameter set and sets every field. A duration part outside the form's range would leave the form invalid and the start button disabled; then, and only then, the parts are worked out anew from T. The method is the only place that knows both the form's ranges and this rule. Then the router opens `/simulation`; the panel sends nothing.
Alternative: passing the set in the address — rejected: the form already keeps what was entered, and the address would need parsing and checking.

### Predictions
Shown as sent, with two decimals. The warning looks only at the predicted packages per hour of the shown suggestion: 0 means no packages at all among the nearest runs, and then an energy per package of 0 is no saving.

## Risks / Trade-offs

- [With 5 or fewer stored runs all three suggestions are the same random candidate] → the panel says at its top that each set is predicted from the stored runs most like it; the README explains the rest.
- [Using a suggestion overwrites what was entered in the form] → that is what the user asked for.
