import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { FakeSocket, snapshot } from '../testing/fixtures';
import { LIVE_SOCKET_FACTORY } from './live-data.service';
import { SimulationDataService } from './simulation-data.service';
import { SimulationDetails, SimulationSummary } from './simulation.models';

function summary(id: number, state = 'RUNNING', consumption = 0): SimulationSummary {
  return {
    simulationId: id, name: `run ${id}`, state, failureReason: '', fullSimulation: true, machineKeys: '',
    startTime: '2026-12-06T10:00:00', duration: 0, totalConsumption: consumption, avgConsumption: 0, countMachines: 6,
  };
}

describe('SimulationDataService', () => {
  let http: HttpTestingController;
  let service: SimulationDataService;
  let socket: FakeSocket;
  let runs: SimulationSummary[];

  function flushLive(): void {
    http.expectOne('/api/machines').flush(snapshot());
    http.expectOne('/api/stats').flush({ healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 });
  }

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: LIVE_SOCKET_FACTORY, useValue: () => socket }],
    });
    http = TestBed.inject(HttpTestingController);
    service = TestBed.inject(SimulationDataService);
    service.runs$.subscribe((r) => (runs = r));
    service.connect();
    flushLive();
  });

  afterEach(() => http.verify());

  it('loads the list from REST', () => {
    http.expectOne('/api/simulations').flush([summary(1, 'FINISHED', 144), summary(2)]);
    expect(runs.map((r) => r.simulationId)).toEqual([1, 2]);
    expect(runs[0].totalConsumption).toBe(144);
  });

  it('updates a known run and adds an unknown one from simulation messages', () => {
    http.expectOne('/api/simulations').flush([summary(1)]);
    socket.send({ type: 'simulation', data: { ...summary(1, 'FINISHED', 144), machines: [], config: {} } });
    socket.send({ type: 'simulation', data: summary(2) });
    expect(runs.map((r) => [r.simulationId, r.state, r.totalConsumption])).toEqual([[1, 'FINISHED', 144], [2, 'RUNNING', 0]]);
    expect((runs[0] as unknown as Record<string, unknown>)['machines']).toBeUndefined();
  });

  it('ignores other message types and messages without an id', () => {
    http.expectOne('/api/simulations').flush([]);
    socket.send({ type: 'simulationLog', data: { simulationId: 5, slotKey: 'x', lines: [] } });
    socket.send({ type: 'simulation', data: { name: 'no id' } });
    expect(runs).toEqual([]);
  });

  it('reloads the list after the socket connects', () => {
    http.expectOne('/api/simulations').flush([]);
    socket.opened.next();
    http.expectOne('/api/machines').flush(snapshot());
    http.expectOne('/api/stats').flush({ healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 });
    http.expectOne('/api/simulations').flush([summary(7, 'FAILED')]);
    expect(runs.map((r) => r.simulationId)).toEqual([7]);
  });

  it('puts a created run into the list at once', () => {
    http.expectOne('/api/simulations').flush([]);
    service.create({ simulationName: 'x' } as never).subscribe();
    const req = http.expectOne({ method: 'POST', url: '/api/simulations' });
    req.flush(summary(3));
    expect(runs.map((r) => r.simulationId)).toEqual([3]);
  });

  describe('watch', () => {
    function details(state: string, lines: string[] | null, patch: Partial<SimulationDetails> = {}): SimulationDetails {
      return {
        ...summary(4, state), config: { speedModifier: 1, errorChance: 0, nonRecoverableErrorChance: 0, maxRetriesPerPackage: 2, errorRecoveryTimeMs: 0, randomSeed: 1, redPackagesCount: 1, bluePackagesCount: 1, packageOrder: 'COLOR_SORTED', verboseLog: false },
        machines: [{ id: 1, name: 'SortingLine', slotKey: 'sortingLine', slotIndex: 0, currentState: 'INIT', running: false, result: null, actionLog: lines }],
        ...patch,
      };
    }

    let seen: (SimulationDetails | null)[];
    let sub: { unsubscribe(): void };

    beforeEach(() => {
      http.expectOne('/api/simulations').flush([]);
      seen = [];
      sub = service.watch(4).subscribe((d) => seen.push(d));
    });
    afterEach(() => sub.unsubscribe());

    const last = () => seen[seen.length - 1];

    it('loads the snapshot with its logs', () => {
      http.expectOne('/api/simulations/4').flush(details('RUNNING', ['l1']));
      expect(last()?.machines[0].actionLog).toEqual(['l1']);
    });

    it('merges simulation messages of that run and keeps the logs; other runs are ignored', () => {
      http.expectOne('/api/simulations/4').flush(details('RUNNING', ['l1']));
      socket.send({ type: 'simulation', data: details('RUNNING', null, { duration: 3 }) });
      expect(last()?.duration).toBe(3);
      expect(last()?.machines[0].actionLog).toEqual(['l1']);
      const count = seen.length;
      socket.send({ type: 'simulation', data: { ...details('RUNNING', null), simulationId: 9 } });
      socket.send({ type: 'simulationLog', data: { simulationId: 9, slotKey: 'sortingLine', lines: ['x'] } });
      expect(seen.length).toBe(count);
    });

    it('replaces a slot window from a simulationLog message', () => {
      http.expectOne('/api/simulations/4').flush(details('RUNNING', ['l1']));
      socket.send({ type: 'simulationLog', data: { simulationId: 4, slotKey: 'sortingLine', lines: ['3 lines skipped', 'l4'] } });
      expect(last()?.machines[0].actionLog).toEqual(['3 lines skipped', 'l4']);
    });

    it('reloads the snapshot when the run has just ended, and after a reconnect', () => {
      http.expectOne('/api/simulations/4').flush(details('RUNNING', ['l1']));
      socket.send({ type: 'simulation', data: details('FINISHED', null) });
      http.expectOne('/api/simulations/4').flush(details('FINISHED', ['l1', 'Slot finished']));
      expect(last()?.machines[0].actionLog).toEqual(['l1', 'Slot finished']);
      socket.opened.next();
      http.expectOne('/api/machines').flush(snapshot());
      http.expectOne('/api/stats').flush({ healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 });
      http.expectOne('/api/simulations').flush([]);
      http.expectOne('/api/simulations/4').flush(details('FINISHED', ['reloaded']));
      expect(last()?.machines[0].actionLog).toEqual(['reloaded']);
    });

    it('stops posting nothing after unsubscribe', () => {
      http.expectOne('/api/simulations/4').flush(details('RUNNING', ['l1']));
      sub.unsubscribe();
      const count = seen.length;
      socket.send({ type: 'simulation', data: details('RUNNING', null, { duration: 9 }) });
      expect(seen.length).toBe(count);
    });
  });

  it('posts stop and restart and merges the answers into the list', () => {
    http.expectOne('/api/simulations').flush([summary(1)]);
    service.stop(1).subscribe();
    http.expectOne({ method: 'POST', url: '/api/simulations/1/stop' }).flush({ ...summary(1, 'FAILED'), failureReason: 'Stopped by user' });
    expect(runs[0].state).toBe('FAILED');
    service.restart(1).subscribe();
    http.expectOne({ method: 'POST', url: '/api/simulations/1/restart' }).flush(summary(2));
    expect(runs.map((r) => r.simulationId)).toEqual([1, 2]);
  });
});
