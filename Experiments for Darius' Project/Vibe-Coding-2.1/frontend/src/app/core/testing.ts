import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EnvironmentProviders, Provider } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';

import { LIVE_SOCKET } from './live-socket';
import {
  GlobalStats,
  Machine,
  MachineState,
  PushMessage,
  SimMachine,
  Simulation,
  SlotKey,
  VacuumGripper
} from './models';

/** Support for unit tests of everything that uses live data. */
export class FakeSocket {
  /** One entry per connection attempt. */
  readonly connections: { open: () => void; messages: Subject<unknown> }[] = [];

  readonly factory = (onOpen: () => void) => {
    const messages = new Subject<unknown>();
    this.connections.push({ open: onOpen, messages });
    return messages;
  };

  get current() {
    return this.connections[this.connections.length - 1];
  }

  push(message: PushMessage): void {
    this.current.messages.next(message);
  }

  providers(): (Provider | EnvironmentProviders)[] {
    return [provideHttpClient(), provideHttpClientTesting(), { provide: LIVE_SOCKET, useValue: this.factory }];
  }

  /** Opens the socket and answers the requests that follow. */
  openAndLoad(machines: Machine[], stats: GlobalStats = unknownStats(), runs: Simulation[] = []): void {
    this.current.open();
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('/api/machines').flush(machines);
    http.expectOne('/api/stats').flush(stats);
    http.expectOne('/api/simulations').flush(runs);
  }
}

export function run(overrides: Partial<Simulation> = {}): Simulation {
  return {
    simulationId: 1,
    name: 'Simulation 1',
    state: 'FINISHED',
    failureReason: null,
    fullSimulation: true,
    machineKeys: '',
    startTime: '2026-01-02T03:04:05.006',
    duration: 1,
    totalConsumption: 144,
    avgConsumption: 24,
    countMachines: 6,
    config: {
      id: 1,
      speedModifier: 100,
      errorChance: 0,
      nonRecoverableErrorChance: 0,
      maxRetriesPerPackage: 2,
      errorRecoveryTimeMs: 10000,
      randomSeed: 7,
      redPackagesCount: 1,
      bluePackagesCount: 1,
      packageOrder: 'COLOR_SORTED',
      verboseLog: false
    },
    machines: [],
    ...overrides
  };
}

export function slot(slotKey: SlotKey, overrides: Partial<SimMachine> = {}): SimMachine {
  return {
    id: 1,
    name: slotKey.split('-')[0],
    slotKey,
    currentState: 'INIT',
    running: false,
    config: run().config,
    result: null,
    ...overrides
  };
}

export function unknownStats(): GlobalStats {
  return { healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 };
}

export function gripper(overrides: Partial<VacuumGripper> = {}): VacuumGripper {
  return {
    ...base('VacuumGripper01', 1, 'VacuumGripper #1'),
    name: 'VacuumGripper',
    actVerticalUp: false,
    actVerticalDown: false,
    actRotRight: false,
    actRotLeft: false,
    actArmOut: false,
    actArmIn: false,
    compressorOn: false,
    valve: false,
    rotation: 0,
    height: 0,
    forward: 0,
    ...overrides
  };
}

export function base(machineId: string, lineIndex: number, displayName: string, state: MachineState = 'STOPPED') {
  return {
    id: lineIndex + 1,
    machineId,
    lineIndex,
    registrationIndex: lineIndex,
    displayName,
    mqttTopic: `PLC/Island 1/x/${machineId}`,
    state,
    temperature: 50.5,
    rpm: 120,
    co2PerEvent: 1,
    electricityKwhPerEvent: 0.001,
    lastMaintenance: 'Never',
    maintenanceDue: 'Unknown'
  };
}
