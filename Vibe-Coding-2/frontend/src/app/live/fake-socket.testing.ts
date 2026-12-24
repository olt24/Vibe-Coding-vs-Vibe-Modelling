import { Provider } from '@angular/core';

import { LIVE_SOCKET_FACTORY, LiveSocket } from './live-connection.service';
import { ActiveRun, RunStatus, SimulatedMachine, Tracking } from './run.model';
import { MACHINE_NAMES, MachineName, Twin } from './twin.model';

/** A socket that a test drives as the backend would. */
export class FakeSocket implements LiveSocket {
  onmessage: WebSocket['onmessage'] = null;
  onclose: WebSocket['onclose'] = null;
  closed = false;

  constructor(readonly url: string) {}

  close(): void {
    this.closed = true;
  }

  send(type: string, data: unknown): void {
    this.sendText(JSON.stringify({ type, data }));
  }

  sendText(text: string): void {
    this.onmessage?.call(null as never, { data: text } as MessageEvent);
  }

  /** The connection ends from the other side. */
  drop(): void {
    this.onclose?.call(null as never, {} as CloseEvent);
  }
}

/** Provides sockets that a test can reach, newest last. */
export function fakeSockets(): { sockets: FakeSocket[]; provider: Provider } {
  const sockets: FakeSocket[] = [];
  return {
    sockets,
    provider: {
      provide: LIVE_SOCKET_FACTORY,
      useValue: (url: string) => {
        const socket = new FakeSocket(url);
        sockets.push(socket);
        return socket;
      },
    },
  };
}

const INITIAL_ATTRIBUTES: Record<MachineName, Twin['attributes']> = {
  SortingLine01: { conveyorRunning: false, colorPresent: null, ejectedToBranch: null },
  VacuumGripper02: { rotation: 0, height: 0, forward: 0 },
  ConveyorBelt01: { forward: false, conveyorRunning: false },
  VacuumGripper01: { rotation: 0, height: 0, forward: 0 },
  MultiProcessing01: {
    gripperPosition: null,
    turntablePosVacuum: false,
    turntablePosBelt: false,
    turntablePosSaw: false,
    sensOven: false,
    ovenLight: false,
    compressorOn: false,
  },
  HighBay01: {
    cantileverForward: false,
    cantileverBackward: false,
    cantileverUp: false,
    cantileverDown: false,
    conveyorForward: false,
    conveyorBackward: false,
    horizontal: 0,
    height: 0,
  },
};

export function twin(machineName: MachineName, changes: Partial<Twin> = {}): Twin {
  return {
    machineName,
    state: 'IDLE',
    timestamp: null,
    ...changes,
    attributes: { ...INITIAL_ATTRIBUTES[machineName], ...changes.attributes },
  };
}

export function allTwins(): Twin[] {
  return MACHINE_NAMES.map((name) => twin(name));
}

const INITIAL_STATE_NAMES: Record<MachineName, string> = {
  SortingLine01: 'WaitingIncoming',
  VacuumGripper02: 'P1',
  ConveyorBelt01: 'WaitingIncoming',
  VacuumGripper01: 'Idle',
  MultiProcessing01: 'WaitingIncoming',
  HighBay01: 'NotReadyToReceive',
};

/** The six simulated twins, idle and empty except as the changes say. */
export function simulatedMachines(
  changes: Partial<Record<MachineName, Partial<SimulatedMachine>>> = {},
): SimulatedMachine[] {
  return MACHINE_NAMES.map((machineName) => ({
    machineName,
    state: 'IDLE',
    stateName: INITIAL_STATE_NAMES[machineName],
    heldPackage: null,
    heatLevel: 0,
    overloadPercent: 0,
    overheatingCounter: 0,
    ...changes[machineName],
  }));
}

/** Activity of all six machines, of the live twins unless a run is named. */
export function activityOf(runId: number | null, samples: boolean[]): unknown[] {
  return MACHINE_NAMES.map((machineName) => ({ machineName, runId, samples }));
}

/**
 * Tracking of a run that has created so many packages: the latest 100 of them,
 * newest first, all red and in the sorting line unless the changes say otherwise.
 */
export function trackingOf(runId: number | null, generated: number, changes: Partial<Tracking> = {}): Tracking {
  return {
    runId,
    generatedPackages: generated,
    packagesPerColour: { RED: generated, BLUE: 0, WHITE: 0 },
    averageLeadTimeSeconds: null,
    realThroughputPerHour: runId === null ? null : generated,
    packages: Array.from({ length: Math.min(generated, 100) }, (_, i) => ({
      id: generated - 1 - i,
      colour: 'RED' as const,
      machine: 'SortingLine01',
      progressPercent: 0,
    })),
    ...changes,
  };
}

/** Run 3 with the default parameters, 42 % done. */
export function activeRunStatus(changes: Partial<ActiveRun> = {}): ActiveRun {
  return {
    running: true,
    runId: 3,
    parameters: {
      simulationDays: 0,
      simulationHours: 2,
      simulationMinutes: 30,
      speedMultiplier: 2,
      packageGenerationInterval: 1,
      machinePowerMultipliers: {
        SortingLine01: 1,
        VacuumGripper02: 1,
        ConveyorBelt01: 1,
        VacuumGripper01: 1,
        MultiProcessing01: 1,
        HighBay01: 1,
      },
    },
    elapsedSimulatedSeconds: 3780,
    totalSimulatedSeconds: 9000,
    percentDone: 42,
    expectedPackages: 150,
    generatedPackages: 64,
    completedPackages: 57,
    overheatingEvents: 2,
    machines: simulatedMachines(),
    ...changes,
  };
}

/** What the backend sends when it has not run anything since it started. */
export const NO_RUN: RunStatus = {
  running: false,
  runId: null,
  parameters: null,
  elapsedSimulatedSeconds: null,
  totalSimulatedSeconds: null,
  percentDone: null,
  expectedPackages: null,
  generatedPackages: null,
  completedPackages: null,
  overheatingEvents: null,
  machines: null,
};
