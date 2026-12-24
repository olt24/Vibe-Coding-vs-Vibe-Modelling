import { Injectable, InjectionToken, OnDestroy, inject } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

import {
  ActivityByMachine,
  ConnectionStatus,
  LiveMessage,
  LiveTwin,
  MACHINES,
  MachineActivity,
  RunStatus,
  SimulatedActivity,
  Tracking,
} from './live.model';

/** What the connection uses of a `WebSocket`. */
export interface LiveSocket {
  onmessage: ((event: { data: unknown }) => void) | null;
  onclose: (() => void) | null;
  close(): void;
}

export const SOCKET_FACTORY = new InjectionToken<(url: string) => LiveSocket>('live socket factory', {
  providedIn: 'root',
  factory: () => (url: string) => new WebSocket(url) as unknown as LiveSocket,
});

export const RECONNECT_DELAY_MILLIS = 1000;
/** The backend sends the activity every second, so this much silence means a dead connection. */
export const SILENCE_LIMIT_MILLIS = 5000;

/**
 * The one connection to the backend's push. It connects when first used, reconnects by itself, and
 * keeps the latest value of everything it receives.
 */
@Injectable({ providedIn: 'root' })
export class LiveConnection implements OnDestroy {
  private readonly createSocket = inject(SOCKET_FACTORY);

  private readonly twins = new BehaviorSubject<LiveTwin[]>([]);
  private readonly activity = new BehaviorSubject<ActivityByMachine>({});
  private readonly simulatedActivity = new BehaviorSubject<SimulatedActivity | null>(null);
  private readonly status = new BehaviorSubject<ConnectionStatus>('connecting');
  private readonly run = new BehaviorSubject<RunStatus | null>(null);
  private readonly runEnded = new Subject<number>();
  private readonly tracking = new BehaviorSubject<Tracking | null>(null);

  /** The latest twin of each machine, in process order. */
  readonly twins$: Observable<LiveTwin[]> = this.twins.asObservable();
  /** The activity samples of the live twins by machine name. */
  readonly activity$: Observable<ActivityByMachine> = this.activity.asObservable();
  /** The latest samples of simulated twins, with the run they are of; null before the first ones. */
  readonly simulatedActivity$: Observable<SimulatedActivity | null> = this.simulatedActivity.asObservable();
  readonly status$: Observable<ConnectionStatus> = this.status.asObservable();
  /** The latest status of the runs; null before the first one has arrived. */
  readonly run$: Observable<RunStatus | null> = this.run.asObservable();
  /** The ID of each run that ends while connected, once its results are stored. */
  readonly runEnded$: Observable<number> = this.runEnded.asObservable();
  /** The latest packages received, with the run they are of; null before the first ones. */
  readonly tracking$: Observable<Tracking | null> = this.tracking.asObservable();

  private socket: LiveSocket | null = null;
  private silenceTimer: ReturnType<typeof setTimeout> | undefined;
  private reconnectTimer: ReturnType<typeof setTimeout> | undefined;
  private destroyed = false;

  constructor() {
    this.connect();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    clearTimeout(this.reconnectTimer);
    this.release();
  }

  private connect(): void {
    const scheme = location.protocol === 'https:' ? 'wss' : 'ws';
    try {
      const socket = this.createSocket(`${scheme}://${location.host}/ws`);
      this.socket = socket;
      socket.onmessage = (event) => this.receive(event.data);
      socket.onclose = () => this.lose();
    } catch (error) {
      console.error('Cannot open the connection to the backend', error);
      this.lose();
      return;
    }
    // Also covers an attempt that neither succeeds nor fails.
    this.expectData();
  }

  private expectData(): void {
    clearTimeout(this.silenceTimer);
    this.silenceTimer = setTimeout(() => this.lose(), SILENCE_LIMIT_MILLIS);
  }

  /** Detaches from the current socket and closes it; its later events have no effect. */
  private release(): void {
    clearTimeout(this.silenceTimer);
    const socket = this.socket;
    this.socket = null;
    if (socket) {
      socket.onmessage = null;
      socket.onclose = null;
      socket.close();
    }
  }

  private lose(): void {
    this.release();
    if (this.destroyed) {
      return;
    }
    this.setStatus('lost');
    clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => this.connect(), RECONNECT_DELAY_MILLIS);
  }

  private receive(text: unknown): void {
    this.expectData();
    const message = parse(text);
    if (!message) {
      return;
    }
    switch (message.type) {
      case 'liveTwins':
        this.merge(message.data);
        break;
      case 'activity':
        this.keepActivity(message.data);
        break;
      case 'run':
        this.run.next(message.data);
        break;
      case 'runEnded':
        this.runEnded.next(message.data.runId);
        break;
      case 'tracking':
        this.tracking.next(message.data);
        break;
    }
    this.setStatus('open');
  }

  /** A message holds all twins or only the changed ones. */
  private merge(received: LiveTwin[]): void {
    const latest = new Map(this.twins.value.map((twin) => [twin.machineName, twin]));
    for (const twin of received) {
      latest.set(twin.machineName, twin);
    }
    this.twins.next(MACHINES.map((name) => latest.get(name)).filter((twin): twin is LiveTwin => !!twin));
  }

  /** The two kinds are kept apart, so that neither can ever be shown for the other. */
  private keepActivity(entries: MachineActivity[]): void {
    const byMachine: ActivityByMachine = Object.fromEntries(
      entries.map((entry) => [entry.machineName, entry.samples]),
    );
    const runId = entries[0]?.runId;
    if (typeof runId === 'number') {
      this.simulatedActivity.next({ runId, byMachine });
    } else {
      this.activity.next(byMachine);
    }
  }

  private setStatus(status: ConnectionStatus): void {
    if (this.status.value !== status) {
      this.status.next(status);
    }
  }
}

/** The message, or null if the text is not a known message with data of its kind. */
function parse(text: unknown): LiveMessage | null {
  if (typeof text !== 'string') {
    return null;
  }
  try {
    const message = JSON.parse(text);
    return message && hasItsData(message.type, message.data) ? (message as LiveMessage) : null;
  } catch {
    return null;
  }
}

function hasItsData(type: unknown, data: any): boolean {
  switch (type) {
    case 'liveTwins':
    case 'activity':
      return Array.isArray(data);
    case 'run':
      return typeof data?.running === 'boolean';
    case 'runEnded':
      return typeof data?.runId === 'number';
    case 'tracking':
      return typeof data?.runId === 'number' && Array.isArray(data.packages) && !!data.packagesPerColour;
    default:
      return false;
  }
}
