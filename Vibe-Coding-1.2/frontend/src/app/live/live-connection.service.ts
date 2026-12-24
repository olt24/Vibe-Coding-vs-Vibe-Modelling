import { Injectable, InjectionToken, OnDestroy, inject } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

import { RunStatus, isRunStatus } from '../simulation/run.model';
import { Tracking, isTracking } from '../tracking/tracking.model';
import { MACHINES, MachineActivity, MachineName, Twin } from './live.model';

/** What the service uses of a WebSocket, so that tests can supply their own. */
export interface SocketLike {
  onopen: ((event: Event) => void) | null;
  onmessage: ((event: MessageEvent) => void) | null;
  onclose: ((event: CloseEvent) => void) | null;
  close(): void;
}

export type SocketFactory = (url: string) => SocketLike;

export const SOCKET_FACTORY = new InjectionToken<SocketFactory>('SOCKET_FACTORY', {
  providedIn: 'root',
  factory: () => (url: string) => new WebSocket(url)
});

/** `connecting` until the first connection succeeds; `lost` while a later one is missing. */
export type ConnectionState = 'connecting' | 'connected' | 'lost';

/** The activity samples of the simulated twins, and the run they belong to. */
export interface SimulatedActivity {
  runId: number;
  samples: ReadonlyMap<MachineName, readonly boolean[]>;
}

type Samples = ReadonlyMap<MachineName, readonly boolean[]>;

const RECONNECT_DELAY_MS = 1000;

/**
 * The one connection to the backend's `/ws`. It opens when first used, reconnects one second after
 * any loss and keeps the latest data, which also stays available while the connection is down.
 */
@Injectable({ providedIn: 'root' })
export class LiveConnectionService implements OnDestroy {
  private readonly createSocket = inject(SOCKET_FACTORY);

  private readonly connectionSubject = new BehaviorSubject<ConnectionState>('connecting');
  private readonly twinsSubject = new BehaviorSubject<readonly Twin[]>([]);
  private readonly activitySubject = new BehaviorSubject<Samples>(new Map());
  private readonly simulatedSubject = new BehaviorSubject<SimulatedActivity | null>(null);
  private readonly runSubject = new BehaviorSubject<RunStatus | null>(null);
  private readonly trackingSubject = new BehaviorSubject<Tracking | null>(null);
  private readonly runEndedSubject = new Subject<number>();

  readonly connection$: Observable<ConnectionState> = this.connectionSubject.asObservable();
  /** The known twins in process order; empty before the first data. */
  readonly twins$: Observable<readonly Twin[]> = this.twinsSubject.asObservable();
  /** The activity samples of each live twin, oldest first. */
  readonly activity$: Observable<Samples> = this.activitySubject.asObservable();
  /** Those of the simulated twins, null while there are none. Check the run ID before showing them. */
  readonly simulatedActivity$: Observable<SimulatedActivity | null> = this.simulatedSubject.asObservable();
  /** The status of the simulation run, wherever it was started or stopped; null before the first data. */
  readonly run$: Observable<RunStatus | null> = this.runSubject.asObservable();
  /**
   * The latest package tracking, null without any. It is not sent when a run ends: check its run ID against
   * the active run before showing it.
   */
  readonly tracking$: Observable<Tracking | null> = this.trackingSubject.asObservable();
  /**
   * The ID of each run that ends while connected and whose results are stored. An event, not a value: whoever
   * subscribes later hears nothing of earlier ends.
   */
  readonly runEnded$: Observable<number> = this.runEndedSubject.asObservable();

  private socket: SocketLike | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private destroyed = false;

  constructor() {
    this.open();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
    }
    this.socket?.close();
  }

  private open(): void {
    const scheme = location.protocol === 'https:' ? 'wss' : 'ws';
    const socket = this.createSocket(`${scheme}://${location.host}/ws`);
    this.socket = socket;
    socket.onopen = () => this.connectionSubject.next('connected');
    socket.onmessage = (event) => this.receive(event.data);
    // A connection that cannot be opened ends with `close` too.
    socket.onclose = () => this.lost();
  }

  private lost(): void {
    this.socket = null;
    if (this.destroyed) {
      return;
    }
    // Before the first success there is nothing to lose: the view goes on saying that it is connecting.
    if (this.connectionSubject.value === 'connected') {
      this.connectionSubject.next('lost');
    }
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.open();
    }, RECONNECT_DELAY_MS);
  }

  /** Applies one message. Anything unreadable or of an unknown type is ignored. */
  private receive(raw: unknown): void {
    let message: { type?: unknown; data?: unknown };
    try {
      message = JSON.parse(String(raw)) ?? {};
    } catch {
      return;
    }
    if (message.type === 'liveTwins' && Array.isArray(message.data)) {
      this.mergeTwins(message.data as Twin[]);
    } else if (message.type === 'activity' && Array.isArray(message.data)) {
      this.replaceActivity(message.data as MachineActivity[]);
    } else if (message.type === 'run' && isRunStatus(message.data)) {
      this.runSubject.next(message.data);
    } else if (message.type === 'tracking' && (message.data === null || isTracking(message.data))) {
      this.trackingSubject.next(message.data);
    } else if (message.type === 'runEnded') {
      this.announceEnd((message.data as { runId?: unknown } | null | undefined)?.runId);
    }
  }

  private announceEnd(runId: unknown): void {
    if (typeof runId === 'number' && Number.isSafeInteger(runId) && runId > 0) {
      this.runEndedSubject.next(runId);
    }
  }

  /** A message holds only the changed twins. The others stay the same objects, so their views do too. */
  private mergeTwins(changed: Twin[]): void {
    const byName = new Map(this.twinsSubject.value.map((twin) => [twin.machineName, twin]));
    for (const twin of changed) {
      byName.set(twin?.machineName, twin);
    }
    this.twinsSubject.next(
      MACHINES.map((name) => byName.get(name)).filter((twin): twin is Twin => twin !== undefined)
    );
  }

  private replaceActivity(activity: MachineActivity[]): void {
    const entries = activity.filter((entry) => Array.isArray(entry?.running));
    this.activitySubject.next(merged(this.activitySubject.value, entries.map(
      (entry) => [entry.machineName, entry.running] as const)));
    this.replaceSimulatedActivity(entries);
  }

  private replaceSimulatedActivity(activity: MachineActivity[]): void {
    const simulated = activity.filter((entry) =>
      typeof entry.simulated?.runId === 'number' && Array.isArray(entry.simulated.running));
    const previous = this.simulatedSubject.value;
    if (simulated.length === 0) {
      // Said once: without a run every message says it again.
      if (previous !== null) {
        this.simulatedSubject.next(null);
      }
      return;
    }
    const runId = simulated[0].simulated!.runId;
    this.simulatedSubject.next({
      runId,
      samples: merged(previous?.runId === runId ? previous.samples : new Map(), simulated.map(
        (entry) => [entry.machineName, entry.simulated!.running] as const))
    });
  }
}

/** The new samples, keeping each array in which nothing changed, so that its chart is not redrawn. */
function merged(previous: Samples, next: readonly (readonly [MachineName, readonly boolean[]])[]): Samples {
  return new Map(next.map(([machine, samples]) => {
    const before = previous.get(machine);
    const unchanged = before !== undefined && before.length === samples.length
      && before.every((sample, index) => sample === samples[index]);
    return [machine, unchanged ? before : samples];
  }));
}
