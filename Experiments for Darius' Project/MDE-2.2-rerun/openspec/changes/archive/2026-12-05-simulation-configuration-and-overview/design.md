# Design

## Context

`gui.simulation.SimulationOverview` holds only a heading. Runs are `Simulation` objects started with the `StartSimulation` command (step 10). A page with a `List<Simulation>` parameter loads the runs and subscribes to new ones. The backend refuses invalid requests but only logs why.

## Goals / Non-Goals

**Goals:**
- Form and list as MontiGem components; all rules as plain Java testable on the JVM and safe for the transpiler.

**Non-Goals:**
- Run details, stop and restart (step 12), estimate, export, import and comparison (later steps).

## Decisions

**Two components** on the page: `NewRunForm(simulations)` and `RunList(simulations)`, each with its own state. Form values are bound two-way to component variables; number fields are text so that a wrong value can be named.

**Rules in `gui.logic`** (`PLAN.md`, UI-only computations): `RunForm` gives the problem of a form as a message, or none, and the default name; `RunListing` filters, sorts and words the values. Numbers are read digit by digit, as parsing exceptions behave differently in the browser. Texts are compared character by character so that JVM and browser sort alike.

**Starting** executes `StartSimulation` only after the check passes. The view creates no domain object.

**Live list.** Found in the browser: the page keeps its runs in one array that grows in place, so a child given that array never recomputes; and `GemTable` with rows from a loop loses rows and throws a DOM error when the loop changes. Therefore the page passes each child a copy of the list, made anew when runs are added, and the list is built from `GemColumn`/`GemRow` with a `RunRow` component. Order within the list uses only start time and name, which never change. What depends on a run's state is decided by a guard per row (`isShown(run.state, …)`); sorted by status, the list consists of one group per status. So filter and status order follow a run without recomputing the list.

**Default name.** The runs reach the form after it is set up, so the proposal follows the list the form is given, as long as the name field still holds the last proposal; after a start the next default is proposed.

**Speeds** are the `SPEED_PRESETS` constant in the frontend constants class.

**Input styling.** Inputs get a fixed width and their rows wrap, as the components set full width inline. The theme's input colours are literal and need global rules for dark mode.

## Risks / Trade-offs

- The generator's input components are used for the first time here; their behaviour is checked in the browser.
- A run started elsewhere while the form is open does not change the proposed name until the next start or visit.
