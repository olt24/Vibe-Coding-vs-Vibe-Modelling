import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, filter, skip, tap } from 'rxjs';
import { LiveDataService } from './live-data.service';
import { applyLog, mergePush } from './simulation-details';
import { RunRequestBody, SimulationDetails, SimulationSummary } from './simulation.models';

/**
 * The runs: a REST snapshot, reloaded after every (re)connect, and the `simulation` push messages merged in by
 * `simulationId` (SIM-4, GEN-2).
 */
@Injectable({ providedIn: 'root' })
export class SimulationDataService {
  private readonly http = inject(HttpClient);
  private readonly live = inject(LiveDataService);
  private readonly runsSubject = new BehaviorSubject<SimulationSummary[]>([]);
  private started = false;

  readonly runs$ = this.runsSubject.asObservable();

  connect(): void {
    if (this.started) {
      return;
    }
    this.started = true;
    this.live.connect();
    this.reload();
    this.live.connected$.pipe(filter((c) => c)).subscribe(() => this.reload());
    this.live.push$.pipe(filter((m) => m.type === 'simulation')).subscribe((m) => this.merge(m.data));
  }

  /** Starts a run; the new run is in the list at once. */
  create(body: RunRequestBody): Observable<SimulationSummary> {
    return this.http.post<SimulationSummary>('/api/simulations', body).pipe(tap((run) => this.merge(run as unknown as Record<string, unknown>)));
  }

  /** Stops a running run; the answer is merged into the list. */
  stop(id: number): Observable<SimulationDetails> {
    return this.http.post<SimulationDetails>(`/api/simulations/${id}/stop`, null).pipe(tap((run) => this.merge(run as unknown as Record<string, unknown>)));
  }

  /** Starts a copy of an ended run; the new run is merged into the list. */
  restart(id: number): Observable<SimulationDetails> {
    return this.http.post<SimulationDetails>(`/api/simulations/${id}/restart`, null).pipe(tap((run) => this.merge(run as unknown as Record<string, unknown>)));
  }

  /**
   * One run with its logs: the REST snapshot, then the `simulation` and `simulationLog` messages of that run (PER-5).
   * It reloads after a reconnect and once more when the run has just ended, so the final logs are complete.
   */
  watch(id: number): Observable<SimulationDetails | null> {
    this.connect();
    return new Observable<SimulationDetails | null>((subscriber) => {
      let current: SimulationDetails | null = null;
      const load = () =>
        this.http.get<SimulationDetails>(`/api/simulations/${id}`).subscribe({
          next: (run) => {
            current = run;
            subscriber.next(current);
          },
          error: () => undefined, // the next connect reloads
        });
      load();
      const reconnects = this.live.connected$.pipe(skip(1), filter((c) => c)).subscribe(() => load());
      const pushes = this.live.push$.subscribe((m) => {
        if (m.data['simulationId'] !== id) {
          return;
        }
        if (m.type === 'simulation') {
          const wasRunning = current?.state === 'RUNNING';
          current = mergePush(current, m.data as unknown as SimulationDetails);
          subscriber.next(current);
          if (wasRunning && current.state !== 'RUNNING') {
            load();
          }
        } else if (m.type === 'simulationLog' && current && typeof m.data['slotKey'] === 'string' && Array.isArray(m.data['lines'])) {
          current = applyLog(current, m.data['slotKey'], m.data['lines'] as string[]);
          subscriber.next(current);
        }
      });
      return () => {
        reconnects.unsubscribe();
        pushes.unsubscribe();
      };
    });
  }

  private reload(): void {
    this.http.get<SimulationSummary[]>('/api/simulations').subscribe({
      next: (list) => list.forEach((run) => this.merge(run as unknown as Record<string, unknown>)),
      error: () => undefined, // the next connect reloads
    });
  }

  private merge(data: Record<string, unknown>): void {
    if (typeof data['simulationId'] !== 'number') {
      return;
    }
    const run: SimulationSummary = {
      simulationId: data['simulationId'],
      name: String(data['name'] ?? ''),
      state: String(data['state'] ?? ''),
      failureReason: String(data['failureReason'] ?? ''),
      fullSimulation: data['fullSimulation'] === true,
      machineKeys: String(data['machineKeys'] ?? ''),
      startTime: String(data['startTime'] ?? ''),
      duration: Number(data['duration'] ?? 0),
      totalConsumption: Number(data['totalConsumption'] ?? 0),
      avgConsumption: Number(data['avgConsumption'] ?? 0),
      countMachines: Number(data['countMachines'] ?? 0),
    };
    const others = this.runsSubject.value.filter((r) => r.simulationId !== run.simulationId);
    this.runsSubject.next([...others, run].sort((a, b) => a.simulationId - b.simulationId));
  }
}
