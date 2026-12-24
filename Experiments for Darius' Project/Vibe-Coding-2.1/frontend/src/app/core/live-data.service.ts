import { HttpClient } from '@angular/common/http';
import { Injectable, OnDestroy, inject } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  Subject,
  Subscription,
  distinctUntilChanged,
  filter,
  forkJoin,
  map,
  timer
} from 'rxjs';

import { LIVE_SOCKET } from './live-socket';
import { GlobalStats, LogWindow, Machine, PushMessage, Simulation } from './models';

export const RECONNECT_MILLIS = 2000;

/**
 * The current machines, global statistics and simulation runs. After every connect of the WebSocket it loads them over REST
 * and then applies the pushed changes; a lost connection is retried every two seconds (SRS GEN-2).
 */
@Injectable({ providedIn: 'root' })
export class LiveDataService implements OnDestroy {
  private readonly http = inject(HttpClient);
  private readonly openSocket = inject(LIVE_SOCKET);
  private readonly machinesSubject = new BehaviorSubject<Machine[]>([]);
  private readonly statsSubject = new BehaviorSubject<GlobalStats | null>(null);
  private readonly runsSubject = new BehaviorSubject<Simulation[] | null>(null);
  private readonly logsSubject = new Subject<LogWindow>();
  private readonly loadedSubject = new Subject<void>();
  private readonly schedulesSubject = new Subject<void>();
  private connection = new Subscription();

  /** The machines in line order; empty until first loaded. */
  readonly machines$: Observable<Machine[]> = this.machinesSubject.asObservable();
  /** The global statistics; null until first loaded. */
  readonly stats$: Observable<GlobalStats | null> = this.statsSubject.asObservable();

  /** All runs, oldest first, without their action logs; null until first loaded. */
  readonly runs$: Observable<Simulation[] | null> = this.runsSubject.asObservable();

  /** Every pushed log window. Logs are not kept here; a view that shows them loads the run itself. */
  readonly logs$: Observable<LogWindow> = this.logsSubject.asObservable();
  /** Emits after each load over REST, so also after every reconnect. */
  readonly loaded$: Observable<void> = this.loadedSubject.asObservable();

  /** Emits when the backend announces a change of the schedules; views of them load again. */
  readonly schedulesChanged$: Observable<void> = this.schedulesSubject.asObservable();

  constructor() {
    this.connect();
  }

  /** One machine, emitted whenever it changes. */
  machine$(machineId: string): Observable<Machine> {
    return this.machines$.pipe(
      map(machines => machines.find(machine => machine.machineId === machineId)),
      filter((machine): machine is Machine => machine !== undefined),
      distinctUntilChanged()
    );
  }

  /** Adds a run that was just created, unless a pushed and so newer one is already there. */
  addRun(run: Simulation): void {
    if (!this.runsSubject.value?.some(known => known.simulationId === run.simulationId)) {
      this.putRun(run);
    }
  }

  /** Takes over a run that the backend answered as it is now, such as a stopped one; its logs are left out. */
  replaceRun(run: Simulation): void {
    this.putRun({ ...run, machines: run.machines.map(({ actionLog, ...machine }) => machine) });
  }

  ngOnDestroy(): void {
    this.connection.unsubscribe();
  }

  private connect(): void {
    const connection = new Subscription();
    this.connection = connection;
    // Pushes that arrive while the values are loading are held back and applied on top of them.
    let held: PushMessage[] | null = [];

    const reconnect = () => {
      if (!connection.closed) {
        connection.unsubscribe();
        this.connection = timer(RECONNECT_MILLIS).subscribe(() => this.connect());
      }
    };

    const load = () => {
      connection.add(
        forkJoin({
          machines: this.http.get<Machine[]>('/api/machines'),
          stats: this.http.get<GlobalStats>('/api/stats'),
          runs: this.http.get<Simulation[]>('/api/simulations')
        }).subscribe({
          next: loaded => {
            this.machinesSubject.next(loaded.machines);
            this.statsSubject.next(loaded.stats);
            this.runsSubject.next(loaded.runs);
            held?.forEach(message => this.apply(message));
            held = null;
            this.loadedSubject.next();
          },
          error: reconnect
        })
      );
    };

    connection.add(
      this.openSocket(load).subscribe({
        next: message => {
          if (held) {
            held.push(message as PushMessage);
          } else {
            this.apply(message as PushMessage);
          }
        },
        error: reconnect,
        complete: reconnect
      })
    );
  }

  private apply(message: PushMessage): void {
    if (message.type === 'machine') {
      const others = this.machinesSubject.value.filter(machine => machine.machineId !== message.data.machineId);
      this.machinesSubject.next([...others, message.data].sort((a, b) => a.lineIndex - b.lineIndex));
    } else if (message.type === 'stats') {
      this.statsSubject.next(message.data);
    } else if (message.type === 'simulation') {
      this.putRun(message.data);
    } else if (message.type === 'simulationLog') {
      this.logsSubject.next(message.data);
    } else if (message.type === 'schedules') {
      this.schedulesSubject.next();
    }
  }

  private putRun(run: Simulation): void {
    const others = (this.runsSubject.value ?? []).filter(known => known.simulationId !== run.simulationId);
    this.runsSubject.next([...others, run].sort((a, b) => a.simulationId - b.simulationId));
  }
}
