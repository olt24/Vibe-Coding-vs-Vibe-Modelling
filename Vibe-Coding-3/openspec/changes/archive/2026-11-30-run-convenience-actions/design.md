# Design

## Context

`SimulationFormService` lives as long as the application and knows each field's default. `LiveConnection.runEnded$` gives the ID of each run that ends while the push connection is up, once its results are stored; the application shell creates the connection, so every view has it. PLAN.md step 19 fixes the behaviour. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A notice is seen wherever the user is, also far down a long view, and never permanently covers anything.

**Non-Goals:**
- Offers for runs that end while a UI is not connected: no `runEnded` message reaches it, and PLAN.md says the notice uses that message.
- Keeping notices across a reload of the page.

## Decisions

### Defaults
The form service resets the form to the defaults it already writes into each field. A reset also clears that fields were touched or changed. The button is an ordinary one beside start and stop, so pressing Enter in a field does not trigger it.

### One component in the shell
`app-run-end-offers` is part of the shell, outside the routed view, so it is there on every route and lives as long as the application. It listens to `runEnded$` from its creation and holds the IDs of the runs that have an offer. Nothing removes an ID but the user's two actions.
Alternative: Angular Material's snack bar — rejected: it shows one message at a time, so a later end would replace an offer the user has neither opened nor dismissed.

### Several offers
Newest first, one line each, with "Open results" and "Dismiss". Many ends make a list that scrolls within a part of the window's height.

### Place
The list comes after the view in the page and sticks to the bottom of the window. While the view is longer than the window, the offers are in sight at the bottom; at the end of the page they come after the content, so they cover nothing for good.
Alternative: a bar below the toolbar — rejected: out of sight when the user is further down. Alternative: a fixed overlay — rejected: it would cover the end of a view until dismissed.

### Opening
"Open results" is a link to `/runs/:id`, so it can also be opened in a new tab; taking it removes the notice. Nothing else in the component navigates.

### Announcing
The list is a status region that exists before it has content, so that screen readers announce a new offer. It comes after the toolbar's announcement of an active run.

## Risks / Trade-offs

- [Notices pile up when many runs end unattended] → each is one line, the list scrolls, and each can be dismissed; replacing or expiring them is what PLAN.md excludes.
- [A notice at the bottom can lie over a control that is being used] → scrolling brings the control above it, and it can be dismissed.
