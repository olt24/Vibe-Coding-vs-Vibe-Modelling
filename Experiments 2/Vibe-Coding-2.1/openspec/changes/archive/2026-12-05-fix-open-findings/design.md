# Design

## Context

`SlotExecution.run` catches unforeseen exceptions and errors of the processor and turns them into a failed outcome, but the machine keeps the state it was in. The dialog's summary is the first element of the scrolling `mat-dialog-content`.

## Goals / Non-Goals

**Goals:**
- Fix both flaws without other changes in behaviour.

**Non-Goals:**
- Other layout changes; new ways to recover from internal errors.

## Decisions

**Error state.** The handler puts the machine into ERROR before the final snapshot. The test gives a slot a batch that throws on its second workpiece, which needs no hook in production code.

**Summary.** The summary moves between the dialog title and the scrolling content. A sticky element inside the content was rejected: it would cover lines of an open log.

## Risks / Trade-offs

- [On a very low window the fixed summary leaves less room to scroll] -> It is one line.
