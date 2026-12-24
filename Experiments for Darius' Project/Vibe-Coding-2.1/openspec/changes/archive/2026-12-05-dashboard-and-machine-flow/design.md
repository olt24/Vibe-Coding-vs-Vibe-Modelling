# Design

## Context

`LiveDataService` offers machines and statistics, and `MachineDetails` opens the dialog by machine ID. Both views exist as title-only components. The application sets `<base href="/">`. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Views built only from existing live data, with their rules as pure, testable functions.

**Non-Goals:**
- Backend changes, schedule information on the dashboard.

## Decisions

**Health presentation** (`dashboard/health.ts`). A pure function maps the score to a band (`good`, `fair`, `poor`, `unknown`) and its texts. Each band has a colour and a word, so the bands are distinguishable without relying on colour. Totals are formatted with `toFixed(2)`, without grouping, as in the acceptance values.

**Preview.** Machines sorted by `registrationIndex`, first `PREVIEW_COUNT`.

**State colours** (`shared/state-colours.ts`). A record keyed by the state type, so a missing state does not compile; light colours that keep dark text readable.

**Flow drawing.** A hand-written SVG template. Positions and the six connections are data keyed by machine ID in `monitoring/flow-layout.ts`; the five machines of the main direction form a row and multi-processing sits below VacuumGripper #2 with one connection down and one up. Arrowheads are drawn as polygons; SVG markers referenced by `url(#id)` break under `<base href>`. A graph library was rejected (Decisions in `PLAN.md`).

**Selection.** Each machine is an SVG group with `role="button"`, `tabindex="0"`, a label, and handlers for click, Enter and Space.

**Missing machines.** The flow draws only configured machines at their fixed places; additional configured machines have no place in it.

## Risks / Trade-offs

- [Long names do not fit into a node] -> Node width chosen for the longest name; check by screenshot.
- [Browser tests see only the initial state] -> Live changes are covered by unit tests and a check against the running system.
