## Context

`POST /api/runs/{id}/optimize` answers with three suggestions in one response (capability `optimization`). The run view (`RunDetailComponent`) loads its run again whenever a run starts or ends or the connection returns, and shows nothing of the run before while it loads another. The form on `/simulation` lives in `SimulationFormService`, a service that outlives the view. Machines are listed everywhere in process order (`MACHINE_NAMES`).

## Goals / Non-Goals

**Goals:**
- The response is kept in the browser, so that switching goals is only a change of what is shown.

**Non-Goals:**
- Keeping suggestions after the user has left the run's view: they are random, and a new request is one click.
- Telling in the form where its values came from, or any change to `/simulation`.
- Any change to the backend.

## Decisions

### A component of its own in the run view
`RunOptimizationComponent` gets the run as its input and sits between the parameters, which it compares with, and the results, whose six charts would otherwise push it far down. It holds the boxes, the pending request, the failure, the answer and the selected goal. It lives as long as the run view shows the same run: a reload only gives it a new input, and going to another run removes it, as the view first shows nothing of the new one. A test covers both.

### The answer is kept with what was asked
The component stores the suggestions together with the kept values it sent. The list is built from this pair and never from the boxes. A new request clears the earlier answer, so that old suggestions never stand next to a pending or failed new one.

### A request is given up when the panel goes
Unlike starting a run, the request changes nothing, so it is cancelled when the panel is removed (`takeUntilDestroyed`). Failures are worded by `SimulationApiService.failureMessage`, which already gives the backend's `message` or says that it could not be reached.

### Native controls where they are enough
The goals are radio buttons and the values to keep are checkboxes, both from Angular Material as the rest of the UI. The values are a table with the columns parameter, run's value and suggested value, in process order after g. Predictions are shown with two decimals, as the results of a run are.

### Copying through the form's service
`SimulationFormService.use(parameters)` sets the whole form, so no field of before remains, and its validators run as for typed values. The panel then navigates to `/simulation`. Nothing is sent. Passing the values in the address or the navigation state was the alternative; the service already is where the form's values live.

## Risks / Trade-offs

- [Using a suggestion overwrites what the user had entered in the form] → That is what the action says it does.
- [Predictions can mislead where unfinished runs are near (PLAN.md I-14)] → The panel says how predictions are made and how such runs count.
- [A run that is active cannot be followed by another] → As for any start: the backend refuses it and `/simulation` shows why.
