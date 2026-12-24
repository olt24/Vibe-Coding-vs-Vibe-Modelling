/** Run statuses for tests, as the backend sends them. */
import { MACHINES, RunStatus, SimulatedMachine } from '../live/live.model';

export const NO_RUN: RunStatus = {
  running: false,
  runId: null,
  parameters: null,
  elapsedSimulatedSeconds: null,
  totalSimulatedSeconds: null,
  percentageDone: null,
  expectedPackages: null,
  generatedPackages: null,
  completedPackages: null,
  overheatingEvents: null,
  machines: null,
};

/** A run of 150 simulated minutes, a third of the way through. */
export function runStatus(values: Partial<RunStatus> = {}): RunStatus {
  return {
    running: true,
    runId: 3,
    parameters: null,
    elapsedSimulatedSeconds: 3000,
    totalSimulatedSeconds: 9000,
    percentageDone: 33.333333,
    expectedPackages: 150,
    generatedPackages: 31,
    completedPackages: 28,
    overheatingEvents: 2,
    machines: simulatedMachines(),
    ...values,
  };
}

/** The six simulated twins, all waiting and empty-handed, except for what is given by machine name. */
export function simulatedMachines(changes: Record<string, Partial<SimulatedMachine>> = {}): SimulatedMachine[] {
  return MACHINES.map((machineName) => ({
    machineName,
    state: 'IDLE',
    stateName: 'WaitingIncoming',
    heldPackage: null,
    heatLevel: 0,
    overloadPercentage: 0,
    overheatingCounter: 0,
    ...changes[machineName],
  }));
}
