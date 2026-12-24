import { DOCUMENT } from '@angular/common';
import { inject, Injectable, InjectionToken, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

import { RunStatus, Tracking } from './run.model';
import { Activity, MachineActivity, MachineName, Twin } from './twin.model';

/** The parts of a WebSocket that the connection uses. */
export type LiveSocket = Pick<WebSocket, 'onmessage' | 'onclose' | 'close'>;

/** Opens sockets; tests replace it with a fake. */
export const LIVE_SOCKET_FACTORY = new InjectionToken<(url: string) => LiveSocket>('LiveSocketFactory', {
  providedIn: 'root',
  factory: () => (url: string) => new WebSocket(url),
});

/** `connected` means that the data of the current connection has arrived. */
export type ConnectionState = 'connecting' | 'connected' | 'lost';

export const RECONNECT_MILLIS = 1000;
/** The backend sends the activity every second, so a longer silence means a dead connection. */
export const SILENCE_LIMIT_MILLIS = 5000;

/**
 * The one connection to the backend's WebSocket. It reconnects by itself, and
 * the backend sends all data again on each new connection.
 */
@Injectable({ providedIn: 'root' })
export class LiveConnectionService implements OnDestroy {
  private readonly open = inject(LIVE_SOCKET_FACTORY);
  private readonly location = inject(DOCUMENT).location;

  private readonly runSubject = new BehaviorSubject<RunStatus | null>(null);
  private readonly trackingSubject = new BehaviorSubject<Tracking | null>(null);
  private readonly runEndedSubject = new Subject<number>();
  private readonly stateSubject = new BehaviorSubject<ConnectionState>('connecting');
  private readonly twinsSubject = new BehaviorSubject<ReadonlyMap<MachineName, Twin>>(new Map());
  private readonly activitySubject = new BehaviorSubject<Activity>({ runId: null, samples: new Map() });

  readonly state$: Observable<ConnectionState> = this.stateSubject.asObservable();
  readonly liveTwins$: Observable<ReadonlyMap<MachineName, Twin>> = this.twinsSubject.asObservable();
  readonly activity$: Observable<Activity> = this.activitySubject.asObservable();

  /** The active or last run; null until the backend has said. */
  readonly run$: Observable<RunStatus | null> = this.runSubject.asObservable();
  /** The packages of the active run; null until the backend has said. */
  readonly tracking$: Observable<Tracking | null> = this.trackingSubject.asObservable();
  /** The ID of each run whose end has been stored while connected. */
  readonly runEnded$: Observable<number> = this.runEndedSubject.asObservable();

  private socket: LiveSocket | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | undefined;
  private silenceTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    this.connect();
  }

  ngOnDestroy(): void {
    clearTimeout(this.reconnectTimer);
    this.release();
  }

  private connect(): void {
    const protocol = this.location.protocol === 'https:' ? 'wss' : 'ws';
    const socket = this.open(`${protocol}://${this.location.host}/ws`);
    this.socket = socket;
    socket.onmessage = (event) => this.receive(String(event.data));
    // An error is always followed by a close.
    socket.onclose = () => this.lose();
    this.expectMessage();
  }

  private receive(text: string): void {
    this.expectMessage();
    let message: { type?: unknown; data?: unknown };
    try {
      message = JSON.parse(text);
    } catch {
      return;
    }
    const data = message?.data as { running?: unknown; runId?: unknown; packages?: unknown } | null | undefined;
    if (message?.type === 'run') {
      if (typeof data?.running === 'boolean') {
        this.runSubject.next(data as RunStatus);
      }
    } else if (message?.type === 'tracking') {
      if (Array.isArray(data?.packages)) {
        this.trackingSubject.next(data as unknown as Tracking);
      }
    } else if (message?.type === 'runEnded') {
      if (typeof data?.runId === 'number') {
        this.runEndedSubject.next(data.runId);
      }
    } else if (!Array.isArray(data)) {
      return;
    } else if (message.type === 'liveTwins') {
      const twins = new Map(this.twinsSubject.value);
      for (const twin of message.data as Twin[]) {
        twins.set(twin.machineName, twin);
      }
      this.twinsSubject.next(twins);
      if (this.stateSubject.value !== 'connected') {
        this.stateSubject.next('connected');
      }
    } else if (message.type === 'activity') {
      const machines = message.data as MachineActivity[];
      this.activitySubject.next({
        runId: machines[0]?.runId ?? null,
        samples: new Map(machines.map((machine) => [machine.machineName, machine.samples])),
      });
    }
  }

  private expectMessage(): void {
    clearTimeout(this.silenceTimer);
    this.silenceTimer = setTimeout(() => this.lose(), SILENCE_LIMIT_MILLIS);
  }

  private lose(): void {
    this.release();
    this.stateSubject.next('lost');
    clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => this.connect(), RECONNECT_MILLIS);
  }

  /** Lets go of the socket: nothing it does later is heard. */
  private release(): void {
    clearTimeout(this.silenceTimer);
    const socket = this.socket;
    if (socket) {
      this.socket = null;
      socket.onmessage = null;
      socket.onclose = null;
      socket.close();
    }
  }
}
