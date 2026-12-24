import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed, discardPeriodicTasks, fakeAsync, tick } from '@angular/core/testing';

import { LiveDataService } from './live-data.service';
import { Machine, Simulation } from './models';
import { FakeSocket, gripper, run, slot, unknownStats } from './testing';

describe('LiveDataService', () => {
  let socket: FakeSocket;
  let service: LiveDataService;
  let http: HttpTestingController;
  let machines: Machine[];

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({ providers: socket.providers() });
  });

  function start(): void {
    service = TestBed.inject(LiveDataService);
    http = TestBed.inject(HttpTestingController);
    service.machines$.subscribe(value => (machines = value));
  }

  const second = () => gripper({ machineId: 'VacuumGripper02', lineIndex: 3, displayName: 'VacuumGripper #2' });

  it('loads the values only once the socket is open', () => {
    start();
    http.expectNone('/api/machines');

    socket.openAndLoad([gripper()]);

    expect(machines.map(machine => machine.machineId)).toEqual(['VacuumGripper01']);
  });

  it('applies pushed machines and statistics and keeps the line order', () => {
    start();
    socket.openAndLoad([gripper(), second()]);
    let co2: number | undefined;
    service.stats$.subscribe(stats => (co2 = stats?.totalCo2Emissions));

    socket.push({ type: 'machine', data: gripper({ state: 'ERROR' }) });
    socket.push({ type: 'stats', data: { ...unknownStats(), totalCo2Emissions: 80 } });

    expect(machines.map(machine => [machine.machineId, machine.state])).toEqual([
      ['VacuumGripper01', 'ERROR'],
      ['VacuumGripper02', 'STOPPED']
    ]);
    expect(co2).toBe(80);
  });

  it('keeps an update that arrives while the values are loading', () => {
    start();
    socket.current.open();

    socket.push({ type: 'machine', data: gripper({ state: 'RUNNING' }) });
    http.expectOne('/api/machines').flush([gripper()]);
    socket.push({ type: 'simulation', data: run({ simulationId: 2, state: 'FINISHED' }) });
    let runs: Simulation[] | null = null;
    service.runs$.subscribe(value => (runs = value));
    expect(runs).toBeNull();
    http.expectOne('/api/stats').flush(unknownStats());
    http.expectOne('/api/simulations').flush([run({ simulationId: 2, state: 'RUNNING' })]);

    expect(machines[0].state).toBe('RUNNING');
    expect(runs!.map((each: Simulation) => each.state)).toEqual(['FINISHED']);
  });

  it('keeps the runs current: loaded, pushed, added and replaced after a reconnect', fakeAsync(() => {
    start();
    let runs: Simulation[] = [];
    service.runs$.subscribe(value => (runs = value ?? []));
    socket.openAndLoad([], unknownStats(), [run({ simulationId: 1 })]);
    const listed = () => runs.map(each => `${each.simulationId} ${each.state}`);

    socket.push({ type: 'simulation', data: run({ simulationId: 3, state: 'RUNNING' }) });
    socket.push({ type: 'simulation', data: run({ simulationId: 2, state: 'RUNNING' }) });
    socket.push({ type: 'simulation', data: run({ simulationId: 3, state: 'FAILED' }) });
    expect(listed()).toEqual(['1 FINISHED', '2 RUNNING', '3 FAILED']);

    service.addRun(run({ simulationId: 3, state: 'RUNNING' }));
    service.addRun(run({ simulationId: 4, state: 'RUNNING' }));
    expect(listed()).toEqual(['1 FINISHED', '2 RUNNING', '3 FAILED', '4 RUNNING']);

    socket.current.messages.complete();
    tick(2000);
    socket.openAndLoad([], unknownStats(), []);
    expect(listed()).toEqual([]);
    discardPeriodicTasks();
  }));

  it('connects again after two seconds when the connection fails or ends, and loads again', fakeAsync(() => {
    start();
    socket.openAndLoad([gripper()]);

    socket.current.messages.error(new Error('lost'));
    tick(1999);
    expect(socket.connections.length).toBe(1);
    tick(1);
    expect(socket.connections.length).toBe(2);

    socket.current.messages.complete();
    tick(2000);
    expect(socket.connections.length).toBe(3);

    socket.openAndLoad([gripper({ state: 'RUNNING' })]);
    expect(machines[0].state).toBe('RUNNING');
    discardPeriodicTasks();
  }));

  it('passes log windows on and announces every load', fakeAsync(() => {
    start();
    const events: string[] = [];
    service.logs$.subscribe(window => events.push(`${window.slotKey}: ${window.actionLog}`));
    service.loaded$.subscribe(() => events.push('loaded'));

    socket.openAndLoad([]);
    socket.push({ type: 'simulationLog', data: { simulationId: 1, slotKey: 'highBay', actionLog: ['a'] } });
    socket.current.messages.complete();
    tick(2000);
    socket.openAndLoad([]);

    expect(events).toEqual(['loaded', 'highBay: a', 'loaded']);
    discardPeriodicTasks();
  }));

  it('passes on that the schedules changed', () => {
    start();
    let changes = 0;
    service.schedulesChanged$.subscribe(() => changes++);
    socket.openAndLoad([]);

    socket.push({ type: 'schedules', data: null });

    expect(changes).toBe(1);
  });

  it('keeps an answered run without its logs', () => {
    start();
    socket.openAndLoad([], unknownStats(), [run({ state: 'RUNNING' })]);
    let runs: Simulation[] = [];
    service.runs$.subscribe(value => (runs = value ?? []));

    service.replaceRun(run({ state: 'FAILED', machines: [slot('highBay', { actionLog: ['a'] })] }));

    expect(runs[0].state).toBe('FAILED');
    expect('actionLog' in runs[0].machines[0]).toBeFalse();
  });

  it('connects again when loading fails', fakeAsync(() => {
    start();
    socket.current.open();

    http.expectOne('/api/machines').flush('down', { status: 502, statusText: 'Bad Gateway' });
    tick(2000);

    expect(socket.connections.length).toBe(2);
    discardPeriodicTasks();
  }));
});
