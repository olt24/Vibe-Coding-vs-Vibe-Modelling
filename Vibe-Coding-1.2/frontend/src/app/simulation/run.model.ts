/** A simulation run as the backend describes it: the bodies of `/api/simulation` and the `run` messages. */

import { MACHINES, MachineName, TwinState } from '../live/live.model';

/** The parameters of a run, SRS Table 3.2, in the format of the API. */
export interface RunParameters {
  simulationDays: number;
  simulationHours: number;
  simulationMinutes: number;
  speedMultiplier: number;
  packageGenerationInterval: number;
  machinePowerMultipliers: Readonly<Record<MachineName, number>>;
}

export type PackageColour = 'RED' | 'BLUE' | 'WHITE';

export interface HeldPackage {
  id: number;
  colour: PackageColour;
}

/** A machine of the active run, its simulated twin. Only `run` messages carry these. */
export interface SimulatedMachine {
  machineName: MachineName;
  state: TwinState;
  /** The name of its state in SRS Table 4.2. */
  stateName: string;
  heldPackage: HeldPackage | null;
  heatLevel: number;
  /** The heat level as a percentage of HEAT_THRESHOLD. */
  overloadPercent: number;
  overheatingCounter: number;
}

export interface ActiveRun {
  running: true;
  runId: number;
  parameters: RunParameters;
  elapsedSimulatedSeconds: number;
  totalSimulatedSeconds: number;
  /** Of the simulated duration, from 0 to 100. */
  percentage: number;
  expectedPackages: number;
  generatedPackages: number;
  completedPackages: number;
  overheatingEvents: number;
  /** The six simulated machines in process order, at the same instant as the figures. */
  machines: readonly SimulatedMachine[];
}

/** Without an active run the backend sends nulls for everything else. */
export interface NoRun {
  running: false;
}

export type RunStatus = ActiveRun | NoRun;

const FIGURES: readonly (keyof ActiveRun)[] = [
  'runId', 'elapsedSimulatedSeconds', 'totalSimulatedSeconds', 'percentage', 'expectedPackages',
  'generatedPackages', 'completedPackages', 'overheatingEvents'
];

/** Whether the data of a `run` message can be shown. */
export function isRunStatus(data: unknown): data is RunStatus {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  const status = data as Record<string, unknown>;
  if (status['running'] === false) {
    return true;
  }
  return status['running'] === true && FIGURES.every((name) => typeof status[name] === 'number')
    && areSimulatedMachines(status['machines']);
}

/** Whether these are the six machines in process order, with what the views read of them. */
function areSimulatedMachines(data: unknown): boolean {
  return Array.isArray(data) && data.length === MACHINES.length && data.every((machine, index) =>
    machine?.machineName === MACHINES[index]
    && typeof machine.state === 'string' && typeof machine.stateName === 'string'
    && ['heatLevel', 'overloadPercent', 'overheatingCounter'].every((name) => typeof machine[name] === 'number')
    && (machine.heldPackage === null || (typeof machine.heldPackage?.id === 'number'
      && typeof machine.heldPackage.colour === 'string')));
}
