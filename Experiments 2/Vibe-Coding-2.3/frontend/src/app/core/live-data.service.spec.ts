import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { LiveDataService, RECONNECT_DELAY_MS, SOCKET_FACTORY } from './live-data.service';
import { Machine, SimulationRequest, SimulationSummary } from './models';

function machine(id: number, lineIndex: number, extra: Partial<Machine> = {}): Machine {
  return {
    id, machineId: 'M' + id, lineIndex, registrationIndex: id, name: 'HighBay', displayName: 'HighBay #' + id,
    mqttTopic: 't', state: 'STOPPED', temperature: 50, rpm: 100, co2PerEvent: 1, electricityKwhPerEvent: 1,
    lastMaintenance: 'Never', maintenanceDue: 'Unknown', ...extra,
  };
}

describe('LiveDataService', () => {
  let http: HttpTestingController;
  let service: LiveDataService;
  let sockets: { subject: Subject<unknown>; open: () => void }[];

  beforeEach(() => {
    sockets = [];
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: SOCKET_FACTORY,
          useValue: (onOpen: () => void) => {
            const subject = new Subject<unknown>();
            sockets.push({ subject, open: onOpen });
            return subject;
          },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    service = TestBed.inject(LiveDataService);
  });

  function answerSnapshots(machines: Machine[], stats = { healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 }, runs: SimulationSummary[] = []) {
    for (const r of http.match('/api/machines')) {
      r.flush(machines);
    }
    for (const r of http.match('/api/stats')) {
      r.flush(stats);
    }
    for (const r of http.match('/api/simulations')) {
      r.flush(runs);
    }
  }

  it('loads the REST snapshot in line order', () => {
    service.start();
    answerSnapshots([machine(2, 1), machine(1, 0), machine(3, 2)]);
    expect(service.machines$.value.map((m) => m.id)).toEqual([1, 2, 3]);
    expect(service.stats$.value?.healthScore).toBe(-1);
  });

  it('replaces a machine by id when a machine message arrives', () => {
    service.start();
    answerSnapshots([machine(1, 0), machine(2, 1)]);
    sockets[0].subject.next({ type: 'machine', data: machine(2, 1, { state: 'RUNNING' }) });
    expect(service.machines$.value.length).toBe(2);
    expect(service.machines$.value[1].state).toBe('RUNNING');
    expect(service.machines$.value[0].state).toBe('STOPPED');
  });

  it('keeps line order when an unknown machine arrives', () => {
    service.start();
    answerSnapshots([machine(1, 0), machine(3, 2)]);
    sockets[0].subject.next({ type: 'machine', data: machine(2, 1) });
    expect(service.machines$.value.map((m) => m.id)).toEqual([1, 2, 3]);
  });

  it('applies stats messages and ignores unknown types', () => {
    service.start();
    answerSnapshots([machine(1, 0)]);
    sockets[0].subject.next({ type: 'stats', data: { healthScore: 63, totalCo2Emissions: 120, totalEnergyConsumption: 0.12 } });
    expect(service.stats$.value?.healthScore).toBe(63);
    sockets[0].subject.next({ type: 'simulation', data: {} });
    sockets[0].subject.next('garbage');
    sockets[0].subject.next(null);
    expect(service.machines$.value.length).toBe(1);
  });

  it('reports the connection and refetches the snapshots when the socket opens', () => {
    service.start();
    answerSnapshots([machine(1, 0)]);
    expect(service.connected$.value).toBeFalse();
    sockets[0].open();
    expect(service.connected$.value).toBeTrue();
    answerSnapshots([machine(1, 0, { state: 'RUNNING' })]);
    expect(service.machines$.value[0].state).toBe('RUNNING');
  });

  it('reconnects every 2 seconds after the connection is lost and refetches after each connect', fakeAsync(() => {
    service.start();
    answerSnapshots([machine(1, 0)]);
    sockets[0].open();
    sockets[0].subject.error(new Error('lost'));
    expect(service.connected$.value).toBeFalse();
    expect(sockets.length).toBe(1);
    tick(RECONNECT_DELAY_MS - 1);
    expect(sockets.length).toBe(1);
    tick(1);
    expect(sockets.length).toBe(2);
    // still down: the next attempt follows 2 s later
    sockets[1].subject.error(new Error('still down'));
    tick(RECONNECT_DELAY_MS);
    expect(sockets.length).toBe(3);
    // connected again: current values are loaded
    sockets[2].open();
    expect(service.connected$.value).toBeTrue();
    answerSnapshots([machine(1, 0, { state: 'ERROR' })]);
    expect(service.machines$.value[0].state).toBe('ERROR');
  }));

  it('reconnects when the socket completes', fakeAsync(() => {
    service.start();
    answerSnapshots([]);
    sockets[0].subject.complete();
    tick(RECONNECT_DELAY_MS);
    expect(sockets.length).toBe(2);
  }));

  describe('simulation runs', () => {
    function run(id: number, extra: Partial<SimulationSummary> = {}): SimulationSummary {
      return {
        simulationId: id, name: 'Simulation ' + id, state: 'RUNNING', failureReason: null, fullSimulation: true,
        machineKeys: '', startTime: '2026-12-06T10:00:0' + id, duration: 0, totalConsumption: 0, countMachines: 6, ...extra,
      };
    }

    it('loads the runs with the snapshots', () => {
      service.start();
      answerSnapshots([], undefined, [run(1), run(2)]);
      expect(service.simulations$.value.map((r) => r.simulationId)).toEqual([1, 2]);
    });

    it('replaces a run by id and adds an unknown one when a simulation message arrives', () => {
      service.start();
      answerSnapshots([], undefined, [run(1)]);
      sockets[0].subject.next({ type: 'simulation', data: run(1, { state: 'FINISHED', totalConsumption: 144 }) });
      sockets[0].subject.next({ type: 'simulation', data: run(2) });
      expect(service.simulations$.value.length).toBe(2);
      expect(service.simulations$.value[0].state).toBe('FINISHED');
      expect(service.simulations$.value[0].totalConsumption).toBe(144);
    });

    it('ignores a simulation message without an id', () => {
      service.start();
      answerSnapshots([], undefined, [run(1)]);
      sockets[0].subject.next({ type: 'simulation', data: {} });
      sockets[0].subject.next({ type: 'simulation', data: null });
      expect(service.simulations$.value.length).toBe(1);
    });

    it('loads the runs again after a reconnect', () => {
      service.start();
      answerSnapshots([], undefined, [run(1)]);
      sockets[0].open();
      answerSnapshots([], undefined, [run(1, { state: 'FINISHED' }), run(2)]);
      expect(service.simulations$.value.length).toBe(2);
      expect(service.simulations$.value[0].state).toBe('FINISHED');
    });

    it('posts a start request and adds the answer to the list', () => {
      service.start();
      answerSnapshots([]);
      const request = { simulationName: 'x' } as SimulationRequest;
      let answered: SimulationSummary | undefined;
      service.startSimulation(request).subscribe((r) => (answered = r));
      const post = http.expectOne((r) => r.method === 'POST' && r.url === '/api/simulations');
      expect(post.request.body).toEqual(request);
      post.flush(run(7));
      expect(answered?.simulationId).toBe(7);
      expect(service.simulations$.value.map((r) => r.simulationId)).toEqual([7]);
    });
  });

  describe('one run', () => {
    const details = (id: number, state = 'RUNNING') => ({ simulationId: id, state, simMachines: [] }) as any;

    it('passes on pushed runs and log windows, ignoring unusable ones', () => {
      const runs: number[] = [];
      const logs: string[][] = [];
      service.runMessages$.subscribe((r) => runs.push(r.simulationId));
      service.logMessages$.subscribe((l) => logs.push(l.lines));
      service.start();
      answerSnapshots([]);
      sockets[0].subject.next({ type: 'simulation', data: details(4) });
      sockets[0].subject.next({ type: 'simulationLog', data: { simulationId: 4, simMachineId: 9, slotKey: 'highBay', lines: ['a'] } });
      sockets[0].subject.next({ type: 'simulationLog', data: {} });
      sockets[0].subject.next({ type: 'simulationLog', data: null });
      expect(runs).toEqual([4]);
      expect(logs).toEqual([['a']]);
    });

    it('does not turn an ended run back into a running one when the start answer is late', () => {
      service.start();
      answerSnapshots([]);
      sockets[0].subject.next({ type: 'simulation', data: details(4, 'FINISHED') });
      service.startSimulation({} as any).subscribe();
      http.expectOne((r) => r.method === 'POST').flush(details(4, 'RUNNING'));
      expect(service.simulations$.value[0].state).toBe('FINISHED');
    });

    it('posts an imported file unchanged and adds the started run', () => {
      const content = '{ "simulationName": "x" }\n';
      service.importSimulation(content).subscribe();
      const post = http.expectOne((r) => r.method === 'POST' && r.url === '/api/simulations/import');
      expect(post.request.body).toBe(content);
      post.flush(details(8));
      expect(service.simulations$.value.map((r) => r.simulationId)).toEqual([8]);
    });

    it('reads a run, stops it and restarts it, keeping the list current', () => {
      service.getSimulation(4).subscribe();
      http.expectOne((r) => r.method === 'GET' && r.url === '/api/simulations/4').flush(details(4));
      service.stopSimulation(4).subscribe();
      http.expectOne((r) => r.method === 'POST' && r.url === '/api/simulations/4/stop').flush(details(4, 'FAILED'));
      service.restartSimulation(4).subscribe();
      http.expectOne((r) => r.method === 'POST' && r.url === '/api/simulations/4/restart').flush(details(5));
      expect(service.simulations$.value.map((r) => [r.simulationId, r.state])).toEqual([[4, 'FAILED'], [5, 'RUNNING']]);
    });
  });

  it('announces changed schedules on a schedules message and when the socket opens', () => {
    let changes = 0;
    service.schedulesChanged$.subscribe(() => changes++);
    service.start();
    answerSnapshots([]);
    sockets[0].subject.next({ type: 'schedules', data: {} });
    expect(changes).toBe(1);
    sockets[0].open();
    answerSnapshots([]);
    expect(changes).toBe(2);
  });

  it('starts only once', () => {
    service.start();
    service.start();
    answerSnapshots([]);
    expect(sockets.length).toBe(1);
  });

  it('survives a failing snapshot request', () => {
    service.start();
    for (const r of http.match('/api/machines')) {
      r.flush('boom', { status: 500, statusText: 'Server Error' });
    }
    for (const r of http.match('/api/stats')) {
      r.flush('boom', { status: 500, statusText: 'Server Error' });
    }
    expect(service.machines$.value).toEqual([]);
    sockets[0].open();
    answerSnapshots([machine(1, 0)]);
    expect(service.machines$.value.length).toBe(1);
  });
});
