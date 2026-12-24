# Design

## Context

The backend sends `runEnded` with the run's ID to each connected client once, after a `run` message without that run, and only when the results are stored. `LiveConnectionService` ignores it; everything else it receives it keeps as the latest value. The app shell is on every view. `createRunForm` holds the defaults, and the form lives in `RunFormService` across views. The router keeps the scroll position across views.

## Goals / Non-Goals

**Goals:** an offer that cannot get lost while the UI is open, and that never gets in the way.

**Non-Goals:** changes to the backend; offering runs that ended while a UI was not connected; keeping notices across a reload; scroll handling for other links; the usability measures of step 21.

## Decisions

**`runEnded` is an event.** The connection gives it as `runEnded$`, which keeps nothing: a view that subscribes later is told nothing of earlier ends, as a client that connects later is not. A message without a whole run ID is ignored. Alternative: deriving ends from `run` messages, which cannot tell whether the results were stored, and which PLAN.md rules out.

**The shell holds the offers.** A component of the shell, `RunEndNoticesComponent`, subscribes as soon as the application starts, before any message can arrive, and keeps the list of IDs, newest first. It is outside the router outlet, so changing views leaves it alone. An ID already listed is not listed twice.

**A notice at the bottom, in the page.** The component follows the view in the document and is `position: sticky` at the bottom: it is in sight wherever the user has scrolled, and at the end of the page it takes its own room, so that nothing stays hidden behind it. Its list is at most 40 % of the window high and scrolls. Without a notice it takes no room. Sticky alone would leave a notice right under a short view, partway up the window, so the shell is a column at least as high as the window, in which the view takes the spare height. Alternatives: a banner above the view, which moves the view under the pointer just as a run ends and is out of sight when scrolled down; a fixed overlay, which hides the end of the view; Material's snack bar, which shows one message at a time.

**Announced, not focused.** The list is in a live region that is always there, so that what appears in it is read out. The focus is not moved. When a notice that holds the focus is dismissed, the browser leaves the focus on the page.

**Opening** is a link to `/runs/:id`, so that it can also be opened in a new tab, and selecting it takes the notice away. Then the page is scrolled to the top. To another view this mostly happens anyway, as a run view is short while it loads. On the page of the run that ended, the router has nowhere to go, and without the scroll the click would seem to do nothing.

**Defaults.** The button resets the form to the values of a new form from `createRunForm`, so the defaults are written down once. It is a plain button: it sends nothing.

## Risks / Trade-offs

- [A UI whose connection is down when a run ends gets no notice] → the backend does not repeat the message; the run is in the list of runs, which reloads on reconnect.
- [Runs started in a loop through the API pile up notices] → each is kept as SIM-10 asks; the list scrolls and each can be dismissed.
- [A sticky box covers part of the view while scrolled] → it is small for one notice, bounded for many, and everything can be scrolled above it.
