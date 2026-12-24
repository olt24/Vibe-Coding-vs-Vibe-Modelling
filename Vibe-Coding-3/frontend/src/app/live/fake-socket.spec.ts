/** A socket for tests: nothing goes over the network. */
import { LiveSocket } from './live-connection.service';
import { LiveTwin, MACHINES, MachineActivity } from './live.model';

export class FakeSocket implements LiveSocket {
  onmessage: ((event: { data: unknown }) => void) | null = null;
  onclose: (() => void) | null = null;
  closed = false;

  constructor(readonly url: string) {}

  close(): void {
    this.closed = true;
  }

  /** Delivers a message; objects are sent as JSON. */
  receive(message: unknown): void {
    this.onmessage?.({ data: typeof message === 'string' ? message : JSON.stringify(message) });
  }

  /** The backend or the network ends the connection. */
  drop(): void {
    this.onclose?.();
  }
}

export class FakeSockets {
  readonly created: FakeSocket[] = [];
  readonly factory = (url: string): LiveSocket => {
    const socket = new FakeSocket(url);
    this.created.push(socket);
    return socket;
  };

  get last(): FakeSocket {
    return this.created[this.created.length - 1];
  }
}

export function twin(machineName: string, attributes: Record<string, unknown> = {}, state = 'IDLE'): LiveTwin {
  return { machineName, state: state as LiveTwin['state'], timestamp: null, attributes };
}

export const allTwins = (): LiveTwin[] => MACHINES.map((name) => twin(name));

export const activity = (samples: boolean[]): MachineActivity[] =>
  MACHINES.map((machineName) => ({ machineName, samples }));
