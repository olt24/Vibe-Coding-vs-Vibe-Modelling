/**
 * What the monitoring view draws: the live twins, or while a run is active its simulated twins
 * (SRS MON-5). Everything a machine shows comes from one of the two, never from both.
 */
import {
  ActivityByMachine,
  LiveTwin,
  MachineState,
  PackageColour,
  RunStatus,
  SimulatedActivity,
  SimulatedMachine,
} from '../live/live.model';
import { SummaryLine, summarize } from './summary';

export interface ShownMachine {
  machineName: string;
  state: MachineState;
  summary: SummaryLine[];
  samples: readonly boolean[];
}

/** A package in the line, at the machine that holds it. */
export interface ShownPackage {
  id: number;
  colour: PackageColour;
  machineName: string;
}

export interface ShownTwins {
  /** The run whose simulated twins are shown; null for the live twins. */
  runId: number | null;
  /** In process order. Empty only for live twins that have not arrived. */
  machines: ShownMachine[];
  /** In order of ID; none with live twins, whose data says nothing about packages. */
  packages: ShownPackage[];
}

/** One instance, so that a card without samples is not redrawn over and over. */
const NO_SAMPLES: readonly boolean[] = [];

export function shownTwins(
  run: RunStatus | null,
  twins: readonly LiveTwin[],
  liveActivity: ActivityByMachine,
  simulatedActivity: SimulatedActivity | null,
): ShownTwins {
  if (!run?.running || !run.machines) {
    return {
      runId: null,
      machines: twins.map((twin) => ({
        machineName: twin.machineName,
        state: twin.state,
        summary: summarize(twin),
        samples: liveActivity[twin.machineName] ?? NO_SAMPLES,
      })),
      packages: [],
    };
  }
  // Samples of an earlier run say nothing about this one.
  const samples = simulatedActivity?.runId === run.runId ? simulatedActivity!.byMachine : {};
  return {
    runId: run.runId,
    machines: run.machines.map((machine) => ({
      machineName: machine.machineName,
      state: machine.state,
      summary: summarizeSimulated(machine),
      samples: samples[machine.machineName] ?? NO_SAMPLES,
    })),
    packages: run.machines
      .flatMap(({ machineName, heldPackage }) => (heldPackage ? [{ ...heldPackage, machineName }] : []))
      .sort((one, other) => one.id - other.id),
  };
}

/** For example "3 (RED)", or "none". */
export function describeHeldPackage(held: SimulatedMachine['heldPackage']): string {
  return held ? `${held.id} (${held.colour})` : 'none';
}

/** A simulated twin has no attributes of Table 3.1; its card shows these instead (PLAN.md I-8). */
function summarizeSimulated(machine: SimulatedMachine): SummaryLine[] {
  return [
    { label: 'Model state', value: machine.stateName },
    { label: 'Package', value: describeHeldPackage(machine.heldPackage) },
  ];
}
