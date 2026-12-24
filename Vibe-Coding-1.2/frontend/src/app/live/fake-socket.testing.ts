import { SocketFactory, SocketLike } from './live-connection.service';
import { MACHINES, MachineName, Twin } from './live.model';

/** A WebSocket that tests drive by hand. */
export class FakeSocket implements SocketLike {
  onopen: ((event: Event) => void) | null = null;
  onmessage: ((event: MessageEvent) => void) | null = null;
  onclose: ((event: CloseEvent) => void) | null = null;
  closed = false;

  constructor(readonly url: string) {}

  close(): void {
    this.closed = true;
  }

  open(): void {
    this.onopen?.(new Event('open'));
  }

  send(type: string, data: unknown): void {
    this.sendRaw(JSON.stringify({ type, data }));
  }

  sendRaw(text: string): void {
    this.onmessage?.(new MessageEvent('message', { data: text }));
  }

  drop(): void {
    this.onclose?.(new CloseEvent('close'));
  }
}

export class FakeSockets {
  readonly created: FakeSocket[] = [];

  readonly factory: SocketFactory = (url) => {
    const socket = new FakeSocket(url);
    this.created.push(socket);
    return socket;
  };

  get latest(): FakeSocket {
    return this.created[this.created.length - 1];
  }
}

const INITIAL_ATTRIBUTES: Record<MachineName, Twin['attributes']> = {
  SortingLine01: { conveyorRunning: false, colorPresent: null, ejectedToBranch: null },
  VacuumGripper02: { rotation: 0, height: 0, forward: 0 },
  ConveyorBelt01: { forward: false, conveyorRunning: false },
  VacuumGripper01: { rotation: 0, height: 0, forward: 0 },
  MultiProcessing01: {
    turntablePosVacuum: false, turntablePosBelt: false, turntablePosSaw: false, sensOven: false,
    ovenLight: false, compressorOn: false, gripperPosition: null
  },
  HighBay01: {
    cantileverForward: false, cantileverBackward: false, cantileverUp: false, cantileverDown: false,
    conveyorForward: false, conveyorBackward: false, horizontal: 0, height: 0
  }
};

/** A twin with its initial values, with the given attributes changed. */
export function twin(machineName: MachineName, changes: Partial<Omit<Twin, 'attributes'>> = {},
  attributes: Twin['attributes'] = {}): Twin {
  return {
    machineName,
    state: 'IDLE',
    timestamp: null,
    ...changes,
    attributes: { ...INITIAL_ATTRIBUTES[machineName], ...attributes }
  };
}

export function allTwins(): Twin[] {
  return MACHINES.map((name) => twin(name));
}
