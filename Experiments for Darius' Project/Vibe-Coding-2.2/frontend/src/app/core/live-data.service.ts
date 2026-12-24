import { HttpClient } from '@angular/common/http';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { BehaviorSubject, Observable, Subject, distinctUntilChanged, map, timer } from 'rxjs';
import { webSocket } from 'rxjs/webSocket';
import { GlobalStats, Machine } from './models';

/** The WebSocket as the service uses it: raw messages, an open signal and a way to close it. */
export interface LiveSocket {
  messages$: Observable<unknown>;
  opened$: Observable<unknown>;
  close(): void;
}

/** Creates a new socket for each (re)connect; tests replace it with a fake. */
export const LIVE_SOCKET_FACTORY = new InjectionToken<() => LiveSocket>('LIVE_SOCKET_FACTORY', {
  providedIn: 'root',
  factory: () => () => {
    const opened = new Subject<Event>();
    const protocol = location.protocol === 'https:' ? 'wss' : 'ws';
    const socket = webSocket<unknown>({
      url: `${protocol}://${location.host}/ws`,
      openObserver: opened,
      // raw text, so that one malformed message cannot end the stream
      deserializer: (event: MessageEvent) => event.data,
    });
    return { messages$: socket.asObservable(), opened$: opened.asObservable(), close: () => socket.complete() };
  },
});

/** A well-formed push message of any type, for services that listen to the same socket. */
export interface PushMessage {
  type: string;
  data: Record<string, unknown>;
}

/** Seconds between reconnect attempts: 2 s (PER-2, GEN-2). */
export const RECONNECT_MS = 2000;

/**
 * Live machines and statistics: REST snapshots first, then the WebSocket push. After a lost connection it retries
 * every 2 s and reloads both snapshots after each connect, so nothing missed during the outage stays missing.
 */
@Injectable({ providedIn: 'root' })
export class LiveDataService {
  private readonly http = inject(HttpClient);
  private readonly socketFactory = inject(LIVE_SOCKET_FACTORY);

  private readonly machinesSubject = new BehaviorSubject<Machine[]>([]);
  private readonly statsSubject = new BehaviorSubject<GlobalStats | null>(null);
  private readonly connectedSubject = new BehaviorSubject<boolean>(false);
  private readonly pushSubject = new Subject<PushMessage>();
  private started = false;

  readonly machines$ = this.machinesSubject.asObservable();
  readonly stats$ = this.statsSubject.asObservable();
  readonly connected$ = this.connectedSubject.asObservable();
  /** Every message with a string type and an object as data, also those this service does not use itself. */
  readonly push$ = this.pushSubject.asObservable();

  /** Starts loading and listening; safe to call from every view. */
  connect(): void {
    if (this.started) {
      return;
    }
    this.started = true;
    this.refetch();
    this.open();
  }

  /** The machine with this ID as it changes, or null while unknown. */
  machine$(machineId: string): Observable<Machine | null> {
    return this.machines$.pipe(
      map((list) => list.find((m) => m.machineId === machineId) ?? null),
      distinctUntilChanged(),
    );
  }

  private refetch(): void {
    this.http.get<Machine[]>('/api/machines').subscribe({
      next: (list) => this.machinesSubject.next(sorted(list)),
      error: () => undefined, // the next connect refetches
    });
    this.http.get<GlobalStats>('/api/stats').subscribe({
      next: (stats) => this.statsSubject.next(stats),
      error: () => undefined,
    });
  }

  private open(): void {
    const socket = this.socketFactory();
    socket.opened$.subscribe(() => {
      this.connectedSubject.next(true);
      this.refetch();
    });
    socket.messages$.subscribe({
      next: (raw) => this.handle(raw),
      error: () => this.lost(),
      complete: () => this.lost(),
    });
  }

  private lost(): void {
    this.connectedSubject.next(false);
    timer(RECONNECT_MS).subscribe(() => this.open());
  }

  private handle(raw: unknown): void {
    let message: { type?: unknown; data?: unknown };
    try {
      message = typeof raw === 'string' ? JSON.parse(raw) : (raw as object);
    } catch {
      return;
    }
    if (message === null || typeof message !== 'object') {
      return;
    }
    const data = message.data as Record<string, unknown> | undefined;
    if (typeof message.type === 'string' && data && typeof data === 'object') {
      this.pushSubject.next({ type: message.type, data });
    }
    if (message.type === 'machine' && data && typeof data['machineId'] === 'string') {
      const machine = data as unknown as Machine;
      const others = this.machinesSubject.value.filter((m) => m.machineId !== machine.machineId);
      this.machinesSubject.next(sorted([...others, machine]));
    } else if (message.type === 'stats' && data && typeof data['healthScore'] === 'number') {
      this.statsSubject.next(data as unknown as GlobalStats);
    }
  }
}

/** Line order, then registration order. */
function sorted(machines: Machine[]): Machine[] {
  return [...machines].sort((a, b) => a.lineIndex - b.lineIndex || a.registrationIndex - b.registrationIndex);
}
