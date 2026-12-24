import { MACHINES, MachineName } from '../live/live.model';
import { createRunForm, runParameters } from './run-form';
import { ActiveRun, SimulatedMachine } from './run.model';

/** The six simulated machines, idle and without packages, with the given ones changed. */
export function simulatedMachines(
  changes: Partial<Record<MachineName, Partial<SimulatedMachine>>> = {}): SimulatedMachine[] {
  return MACHINES.map((machineName) => ({
    machineName,
    state: 'IDLE' as const,
    stateName: 'WaitingIncoming',
    heldPackage: null,
    heatLevel: 0,
    overloadPercent: 0,
    overheatingCounter: 0,
    ...changes[machineName]
  }));
}

/** A run five minutes into the default 150, with the given values changed. */
export function activeRun(changes: Partial<ActiveRun> = {}): ActiveRun {
  return {
    running: true,
    runId: 3,
    parameters: runParameters(createRunForm()),
    elapsedSimulatedSeconds: 300,
    totalSimulatedSeconds: 9000,
    percentage: 100 * 300 / 9000,
    expectedPackages: 150,
    generatedPackages: 6,
    completedPackages: 2,
    overheatingEvents: 1,
    machines: simulatedMachines(),
    ...changes
  };
}

/** What the backend sends without an active run. */
export function idleRun() {
  return {
    running: false as const,
    runId: null,
    parameters: null,
    elapsedSimulatedSeconds: null,
    totalSimulatedSeconds: null,
    percentage: null,
    expectedPackages: null,
    generatedPackages: null,
    completedPackages: null,
    overheatingEvents: null,
    machines: null
  };
}
