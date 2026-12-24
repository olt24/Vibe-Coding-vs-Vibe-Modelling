# Design

## Context

`SimulationEngine` already offers `state`, `stateName`, `heatLevel` and `overheatingCounter` per machine, and `RunController` publishes progress every 250 ms from its own thread. The monitoring page lists the live twins and the activity samples and hands six states to `LineSchematic`. `LiveTwinSync` samples the live activity each second and keeps 60 samples per machine.

## Goals / Non-Goals

**Goals:** MON-5 and the run part of MON-3 without any write of a run to live data.

**Non-Goals:** a history of simulated twins; Table 3.1 attributes for the simulation (interpretation 9).

## Decisions

**D1 – `ftdt.sim.TwinMirror`.** A mirror belonging to one run, like `PackageMirror`: it copies the engine's six machines into the `SimulatedTwin` objects with each publication and writes only changed values, so the first publication of a run is the reset. A static start-up method creates the six objects in process order, removes surplus ones, gives them their initial values and removes simulated samples.

**D2 – One sample class, one flag.** `ActivitySample` gets `boolean simulated = false`; a second class would double the chart code of the page. `LiveTwinSync` skips simulated samples when it takes up the stored ones. The mirror records simulated samples on a 1 s schedule of the run clock, checked at every tick, starting with the run; it remembers their IDs to keep 60 per machine.

**D3 – Overload is the engine's.** MOD-6 resets the heat level in the instant the event is counted (interpretation 2), so an overheated machine of a run reads 0 % and a run never shows more than 100 %. PLAN's check "105 % after heat level 21 and one event" is met by the calculation of the twin, tested directly; showing the level from before the reset as current overload was rejected as contrary to MOD-6 and MON-3.

**D4 – The page switches what it reads.** It keeps iterating over the live twins for its cards (one per machine, always present) and gets the simulated twins as a further list; its helpers pick the simulated twin of the same name while `runActive`. Every value is read through a method taking the twin, so that the page observes it.

**D5 – Details in two blocks**, headed "live" (the lines shown today) and "simulation". Outside a run there are no headings.

**D6 – Views must not stop a run.** As with package tracking, a failure to update the mirrored twins or samples is logged and the run goes on.

## Risks / Trade-offs

- [Twice as many samples change during a run, 12 writes per second] → checked in the browser.
- [Live ticks and the runner create samples on different threads] → they already write concurrently and touch different objects.
- [Schema change] → set `backend/data/` aside.

## Open Questions

None.
