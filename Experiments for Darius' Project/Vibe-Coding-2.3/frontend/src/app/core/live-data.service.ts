import { HttpClient } from '@angular/common/http';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { BehaviorSubject, Observable, Subject, tap, timer } from 'rxjs';
import { webSocket } from 'rxjs/webSocket';
import {
  Machine,
  PushMessage,
  SimulationDetails,
  SimulationLogMessage,
  SimulationRequest,
  SimulationSummary,
  Stats,
} from './models';

/** Opens the push socket; `onOpen` is called each time the socket is connected. */
export type SocketFactory = (onOpen: () => void) => Observable<unknown>;

export const RECONNECT_DELAY_MS = 2000;

export const SOCKET_FACTORY = new InjectionToken<SocketFactory>('SOCKET_FACTORY', {
  providedIn: 'root',
  factory: () => (onOpen) => {
    const scheme = location.protocol === 'https:' ? 'wss:' : 'ws:';
    return webSocket<unknown>({ url: `${scheme}//${location.host}/ws`, openObserver: { next: () => onOpen() } });
  },
});

/**
 * The live data every view shares: the machines (in line order) and the statistics. It loads
 * a REST snapshot, applies pushed changes, and after a lost connection reconnects every 2 s
 * and loads the snapshot again (GEN-2, PER-2).
 */
@Injectable({ providedIn: 'root' })
export class LiveDataService {
  private readonly http = inject(HttpClient);
  private readonly socketFactory = inject(SOCKET_FACTORY);

  readonly machines$ = new BehaviorSubject<Machine[]>([]);
  readonly stats$ = new BehaviorSubject<Stats | null>(null);
  /** Every simulation run, in the order received; views sort and filter them. */
  readonly simulations$ = new BehaviorSubject<SimulationSummary[]>([]);
  /** Pushed runs with their slots (without logs), for views that show one run. */
  readonly runMessages$ = new Subject<SimulationDetails>();
  /** Pushed log windows. */
  readonly logMessages$ = new Subject<SimulationLogMessage>();
  /** Schedules changed, or the connection was (re)established: views load them again. */
  readonly schedulesChanged$ = new Subject<void>();
  readonly connected$ = new BehaviorSubject<boolean>(false);

  private started = false;

  start(): void {
    if (this.started) {
      return;
    }
    this.started = true;
    this.fetchSnapshots();
    this.connect();
  }

  private connect(): void {
    this.socketFactory(() => {
      this.connected$.next(true);
      this.fetchSnapshots();
      this.schedulesChanged$.next();
    }).subscribe({
      next: (message) => this.onMessage(message as PushMessage),
      error: () => this.lost(),
      complete: () => this.lost(),
    });
  }

  private lost(): void {
    this.connected$.next(false);
    timer(RECONNECT_DELAY_MS).subscribe(() => this.connect());
  }

  private fetchSnapshots(): void {
    this.http.get<Machine[]>('/api/machines').subscribe({
      next: (machines) => this.machines$.next(sortByLine(machines)),
      error: () => undefined, // the next (re)connect loads it again
    });
    this.http.get<SimulationSummary[]>('/api/simulations').subscribe({
      next: (runs) => this.simulations$.next(runs),
      error: () => undefined,
    });
    this.http.get<Stats>('/api/stats').subscribe({
      next: (stats) => this.stats$.next(stats),
      error: () => undefined,
    });
  }

  private onMessage(message: PushMessage): void {
    if (!message || typeof message.type !== 'string') {
      return;
    }
    if (message.type === 'machine') {
      this.upsert(message.data as Machine);
    } else if (message.type === 'stats') {
      this.stats$.next(message.data as Stats);
    } else if (message.type === 'simulation') {
      const run = message.data as SimulationDetails;
      this.upsertRun(run);
      if (run && Array.isArray(run.simMachines)) {
        this.runMessages$.next(run);
      }
    } else if (message.type === 'schedules') {
      this.schedulesChanged$.next();
    } else if (message.type === 'simulationLog') {
      const log = message.data as SimulationLogMessage;
      if (log && Array.isArray(log.lines)) {
        this.logMessages$.next(log);
      }
    }
  }

  /** Starts a run (POST /api/simulations); the answer is added to the list at once. */
  startSimulation(request: SimulationRequest): Observable<SimulationSummary> {
    return this.http.post<SimulationSummary>('/api/simulations', request).pipe(tap((run) => this.upsertRun(run)));
  }

  /** Starts a run from a configuration file, sent unchanged; the backend does all checks (SIM-9). */
  importSimulation(content: string): Observable<SimulationDetails> {
    return this.http
      .post<SimulationDetails>('/api/simulations/import', content, { headers: { 'Content-Type': 'application/json' } })
      .pipe(tap((run) => this.upsertRun(run)));
  }

  getSimulation(id: number): Observable<SimulationDetails> {
    return this.http.get<SimulationDetails>(`/api/simulations/${id}`);
  }

  stopSimulation(id: number): Observable<SimulationDetails> {
    return this.http.post<SimulationDetails>(`/api/simulations/${id}/stop`, null).pipe(tap((run) => this.upsertRun(run)));
  }

  /** Answers with the new run. */
  restartSimulation(id: number): Observable<SimulationDetails> {
    return this.http.post<SimulationDetails>(`/api/simulations/${id}/restart`, null).pipe(tap((run) => this.upsertRun(run)));
  }

  private upsertRun(run: SimulationSummary): void {
    if (!run || typeof run.simulationId !== 'number') {
      return;
    }
    const runs = this.simulations$.value;
    const index = runs.findIndex((r) => r.simulationId === run.simulationId);
    if (index < 0) {
      this.simulations$.next([...runs, run]);
    } else if (runs[index].state === 'RUNNING' || run.state !== 'RUNNING') {
      // a start or restart answer can arrive after the pushed end of a fast run: ended stays ended
      const copy = [...runs];
      copy[index] = run;
      this.simulations$.next(copy);
    }
  }

  private upsert(machine: Machine): void {
    const others = this.machines$.value.filter((m) => m.id !== machine.id);
    this.machines$.next(sortByLine([...others, machine]));
  }
}

function sortByLine(machines: Machine[]): Machine[] {
  return [...machines].sort((a, b) => a.lineIndex - b.lineIndex);
}
