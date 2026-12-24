import { Subject } from 'rxjs';
import { LiveSocket } from '../core/live-data.service';
import { Machine } from '../core/models';

/** A machine of the delivered configuration with initial values; overrides replace attributes. */
export function machine(machineId: string, overrides: Partial<Machine> = {}): Machine {
  const types: Record<string, { name: string; line: number; reg: number; folder: string; attrs: Machine[string][] | object }> = {
    SortingLine01: { name: 'SortingLine', line: 0, reg: 3, folder: 'SortingLine', attrs: { conveyorRunning: false, compressorRunning: false, actRedEjector: false } },
    VacuumGripper01: { name: 'VacuumGripper', line: 1, reg: 4, folder: 'VacuumGripper', attrs: gripper() },
    ConveyorBelt01: { name: 'ConveyorBelt', line: 2, reg: 0, folder: 'ConveyorBelt', attrs: { forward: false, conveyorRunning: false } },
    VacuumGripper02: { name: 'VacuumGripper', line: 3, reg: 5, folder: 'VacuumGripper', attrs: gripper() },
    MultiProcessing01: { name: 'MultiProcessingwithOven', line: 4, reg: 2, folder: 'MultiProcessing', attrs: { conveyorRunning: false, actOvenInward: false, sensOven: false, ovenLight: false, actGripperToOven: false, sensTurntablePosVacuum: false, actRotClockwise: false, sensTurntablePosSaw: false, actSaw: false, conveyorForward: false, compressor: false } },
    HighBay01: { name: 'HighBay', line: 5, reg: 1, folder: 'HighBay', attrs: { actDown: false, actUp: false, actCantileverForward: false, actCantileverBackward: false } },
  };
  const t = types[machineId];
  const number = Number(machineId.slice(-2));
  return {
    machineId,
    lineIndex: t.line,
    registrationIndex: t.reg,
    name: t.name,
    displayName: `${t.name} #${number}`,
    mqttTopic: `PLC/Island 1/${t.folder}/${machineId}`,
    state: 'STOPPED',
    temperature: 52.4,
    rpm: 118,
    co2PerEvent: 1,
    electricityKwhPerEvent: 0.001,
    lastMaintenance: 'Never',
    maintenanceDue: 'Unknown',
    ...(t.attrs as object),
    ...overrides,
  } as Machine;
}

function gripper(): object {
  return {
    actVerticalUp: false, actVerticalDown: false, actRotRight: false, actRotLeft: false,
    actArmOut: false, actArmIn: false, compressorOn: false, valve: false,
    rotation: 0, height: 0, forward: 0,
  };
}

export const LINE_ORDER = ['SortingLine01', 'VacuumGripper01', 'ConveyorBelt01', 'VacuumGripper02', 'MultiProcessing01', 'HighBay01'];

/** All six machines, deliberately not in line order, as a snapshot might arrive. */
export function snapshot(): Machine[] {
  return ['HighBay01', 'ConveyorBelt01', 'SortingLine01', 'VacuumGripper02', 'MultiProcessing01', 'VacuumGripper01'].map(
    (id) => machine(id),
  );
}

/** A fake WebSocket: tests push raw messages and signal open, close and error. */
export class FakeSocket implements LiveSocket {
  readonly messages = new Subject<unknown>();
  readonly opened = new Subject<void>();
  messages$ = this.messages.asObservable();
  opened$ = this.opened.asObservable();
  closed = false;
  close(): void {
    this.closed = true;
  }
  send(message: unknown): void {
    this.messages.next(typeof message === 'string' ? message : JSON.stringify(message));
  }
}
