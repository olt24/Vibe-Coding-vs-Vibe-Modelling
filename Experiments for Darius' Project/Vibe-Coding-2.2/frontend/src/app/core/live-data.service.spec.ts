import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FakeSocket, LINE_ORDER, machine, snapshot } from '../testing/fixtures';
import { LIVE_SOCKET_FACTORY, LiveDataService, RECONNECT_MS } from './live-data.service';
import { GlobalStats, Machine } from './models';

describe('LiveDataService', () => {
  let http: HttpTestingController;
  let service: LiveDataService;
  let sockets: FakeSocket[];
  let machines: Machine[];
  let stats: GlobalStats | null;
  let connected: boolean;

  const STATS: GlobalStats = { healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 };

  function flushSnapshots(list: Machine[] = snapshot(), s: GlobalStats = STATS): void {
    http.expectOne('/api/machines').flush(list);
    http.expectOne('/api/stats').flush(s);
  }

  beforeEach(() => {
    sockets = [];
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: LIVE_SOCKET_FACTORY, useValue: () => sockets[sockets.push(new FakeSocket()) - 1] },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    service = TestBed.inject(LiveDataService);
    service.machines$.subscribe((m) => (machines = m));
    service.stats$.subscribe((s) => (stats = s));
    service.connected$.subscribe((c) => (connected = c));
  });

  afterEach(() => http.verify());

  it('loads both REST snapshots and shows the machines in line order', () => {
    service.connect();
    flushSnapshots();
    expect(machines.map((m) => m.machineId)).toEqual(LINE_ORDER);
    expect(stats).toEqual(STATS);
    expect(connected).toBeFalse();
  });

  it('is connected after the socket opens and reloads both snapshots then', () => {
    service.connect();
    flushSnapshots();
    sockets[0].opened.next();
    expect(connected).toBeTrue();
    flushSnapshots([machine('HighBay01', { state: 'RUNNING' })], { ...STATS, healthScore: 50 });
    expect(machines.length).toBe(1);
    expect(stats?.healthScore).toBe(50);
  });

  it('connect() is idempotent', () => {
    service.connect();
    service.connect();
    flushSnapshots();
    expect(sockets.length).toBe(1);
  });

  it('replaces a machine by ID on a machine message and keeps the line order', () => {
    service.connect();
    flushSnapshots();
    sockets[0].send({ type: 'machine', data: machine('ConveyorBelt01', { state: 'ERROR' }) });
    expect(machines.map((m) => m.machineId)).toEqual(LINE_ORDER);
    expect(machines.find((m) => m.machineId === 'ConveyorBelt01')?.state).toBe('ERROR');
    expect(machines.length).toBe(6);
  });

  it('inserts a machine it does not know at its line position', () => {
    service.connect();
    flushSnapshots([machine('HighBay01'), machine('SortingLine01')]);
    sockets[0].send({ type: 'machine', data: machine('ConveyorBelt01') });
    expect(machines.map((m) => m.machineId)).toEqual(['SortingLine01', 'ConveyorBelt01', 'HighBay01']);
  });

  it('replaces the statistics on a stats message', () => {
    service.connect();
    flushSnapshots();
    sockets[0].send({ type: 'stats', data: { healthScore: 90, totalCo2Emissions: 120, totalEnergyConsumption: 0.12 } });
    expect(stats).toEqual({ healthScore: 90, totalCo2Emissions: 120, totalEnergyConsumption: 0.12 });
  });

  it('ignores malformed messages and keeps working', () => {
    service.connect();
    flushSnapshots();
    const before = machines;
    for (const bad of ['not json', '{}', 'null', '42', '{"type":"machine"}', '{"type":"machine","data":{}}',
      '{"type":"stats","data":{"healthScore":"x"}}', '{"type":"other","data":{"machineId":"HighBay01"}}']) {
      sockets[0].send(bad);
    }
    expect(machines).toBe(before);
    expect(stats).toEqual(STATS);
    sockets[0].send({ type: 'machine', data: machine('HighBay01', { state: 'RUNNING' }) });
    expect(machines.find((m) => m.machineId === 'HighBay01')?.state).toBe('RUNNING');
  });

  it('machine$ follows one machine and is null while unknown', () => {
    const seen: (string | undefined)[] = [];
    service.machine$('HighBay01').subscribe((m) => seen.push(m?.state));
    service.connect();
    flushSnapshots();
    sockets[0].send({ type: 'machine', data: machine('HighBay01', { state: 'RUNNING' }) });
    sockets[0].send({ type: 'machine', data: machine('SortingLine01', { state: 'ERROR' }) });
    expect(seen).toEqual([undefined, 'STOPPED', 'RUNNING']);
  });

  it('retries after 2 s when the socket closes and reloads both snapshots after the next connect', fakeAsync(() => {
    service.connect();
    flushSnapshots();
    sockets[0].opened.next();
    flushSnapshots();
    expect(connected).toBeTrue();

    sockets[0].messages.complete(); // connection lost
    expect(connected).toBeFalse();
    tick(RECONNECT_MS - 1);
    expect(sockets.length).toBe(1);
    tick(1);
    expect(sockets.length).toBe(2);

    sockets[1].opened.next();
    expect(connected).toBeTrue();
    flushSnapshots([machine('HighBay01', { state: 'ERROR' })]);
    expect(machines[0].state).toBe('ERROR');
  }));

  it('keeps retrying every 2 s while the connection fails', fakeAsync(() => {
    service.connect();
    flushSnapshots();
    sockets[0].messages.error(new Error('refused'));
    tick(RECONNECT_MS);
    expect(sockets.length).toBe(2);
    sockets[1].messages.error(new Error('refused'));
    expect(connected).toBeFalse();
    tick(RECONNECT_MS);
    expect(sockets.length).toBe(3);
    sockets[2].messages.error(new Error('refused'));
    tick(RECONNECT_MS);
    expect(sockets.length).toBe(4);
  }));

  it('survives a failing REST request', () => {
    service.connect();
    http.expectOne('/api/machines').flush('x', { status: 500, statusText: 'Server Error' });
    http.expectOne('/api/stats').flush('x', { status: 500, statusText: 'Server Error' });
    expect(machines).toEqual([]);
    sockets[0].send({ type: 'machine', data: machine('HighBay01') });
    expect(machines.length).toBe(1);
  });

  it('passes every well-formed message on as push$, also unknown types, and skips malformed ones', () => {
    service.connect();
    flushSnapshots();
    const seen: string[] = [];
    service.push$.subscribe((m) => seen.push(m.type));
    sockets[0].send({ type: 'simulation', data: { simulationId: 1 } });
    sockets[0].send({ type: 'simulationLog', data: { simulationId: 1 } });
    sockets[0].send('not json');
    sockets[0].send({ type: 'simulation' });
    sockets[0].send({ data: {} });
    expect(seen).toEqual(['simulation', 'simulationLog']);
  });
});
