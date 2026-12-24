import { ApplicationRef } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { FILE_SAVER } from '../shared/file-saver';
import { LIVE_SOCKET_FACTORY } from '../core/live-data.service';
import { SimulationDetails, SimulationMachine } from '../core/simulation.models';
import { FakeSocket, snapshot } from '../testing/fixtures';
import { textOf } from '../testing/setup';
import { RunDetailsDialogComponent } from './run-details-dialog.component';

const SLOTS = [
  ['sortingLine', 'SortingLine'], ['vacuumGripper-1', 'VacuumGripper'], ['conveyorBelt', 'ConveyorBelt'],
  ['vacuumGripper-2', 'VacuumGripper'], ['multiProcessing', 'MultiProcessingwithOven'], ['highBay', 'HighBay'],
];

function slot(i: number, processed: number, log: string[]): SimulationMachine {
  return {
    id: i + 1, name: SLOTS[i][1], slotKey: SLOTS[i][0], slotIndex: i, currentState: 'INITIALIZED_IDLE', running: false,
    result: { machineName: SLOTS[i][1], processedPackagesCount: processed, errorCount: 0, downtimeMs: 0, simulatedDurationMs: 1, realDurationMs: 1, consumption: 1, throughput: 1, duration: 1 },
    actionLog: log,
  };
}

function run(state: string, patch: Partial<SimulationDetails> = {}, log: string[] = ['2026-12-06 10:00:00.000 Slot finished: 2/2 workpieces']): SimulationDetails {
  return {
    simulationId: 7, name: 'AC-5', state, failureReason: '', fullSimulation: true, machineKeys: '', startTime: '2026-12-06T10:00:00', duration: 1,
    totalConsumption: 144, avgConsumption: 24, countMachines: 6,
    config: { speedModifier: 100, errorChance: 0, nonRecoverableErrorChance: 0, maxRetriesPerPackage: 2, errorRecoveryTimeMs: 0, randomSeed: 1, redPackagesCount: 1, bluePackagesCount: 1, packageOrder: 'COLOR_SORTED', verboseLog: false },
    machines: SLOTS.map((_, i) => slot(i, 2, i === 0 ? log : [])),
    ...patch,
  };
}

describe('RunDetailsDialogComponent', () => {
  let http: HttpTestingController;
  let socket: FakeSocket;
  let dialog: MatDialog;
  let saved: { name: string; content: string }[];

  function open(details: SimulationDetails): void {
    socket = new FakeSocket();
    saved = [];
    TestBed.configureTestingModule({
      imports: [MatDialogModule],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideNoopAnimations(), { provide: LIVE_SOCKET_FACTORY, useValue: () => socket }, { provide: FILE_SAVER, useValue: (name: string, content: string) => saved.push({ name, content }) }],
    });
    http = TestBed.inject(HttpTestingController);
    dialog = TestBed.inject(MatDialog);
    RunDetailsDialogComponent.open(dialog, 7);
    flushOthers();
    http.expectOne('/api/simulations/7').flush(details);
    tick();
  }

  /** The list and live-data requests the service makes when it connects. */
  function flushOthers(): void {
    http.expectOne('/api/machines').flush(snapshot());
    http.expectOne('/api/stats').flush({ healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 });
    http.expectOne('/api/simulations').flush([]);
  }

  const tick = () => TestBed.inject(ApplicationRef).tick();
  const q = (id: string) => Array.from(document.querySelectorAll(`[data-testid=${id}]`)) as HTMLElement[];
  const one = (id: string) => q(id)[0];

  afterEach(() => {
    dialog.closeAll();
    http.verify();
  });

  it('shows id, name, summary, mode and the six slots with key, progress and state', () => {
    open(run('FINISHED'));
    expect(textOf(one('run-details-title'))).toBe('AC-5');
    expect(textOf(one('run-details-id'))).toBe('7');
    expect(textOf(one('run-summary'))).toBe('Completed in 1 s');
    expect(textOf(one('run-details-mode'))).toBe('full');
    expect(q('slot-title').map(textOf)).toEqual([
      'SortingLine (sortingLine)', 'VacuumGripper (vacuumGripper-1)', 'ConveyorBelt (conveyorBelt)',
      'VacuumGripper (vacuumGripper-2)', 'MultiProcessingwithOven (multiProcessing)', 'HighBay (highBay)',
    ]);
    expect(q('slot-progress').map(textOf)).toEqual(Array(6).fill('2 / 2'));
    expect(q('slot-state').map(textOf)).toEqual(Array(6).fill('INITIALIZED_IDLE'));
  });

  it('keeps every log collapsed until it is opened', () => {
    open(run('FINISHED'));
    expect(q('slot-log').length).toBe(0);
    expect(q('log-line').length).toBe(0);
    one('slot-log-toggle').click();
    tick();
    expect(q('slot-log').length).toBe(1);
    expect(q('log-line').map(textOf)).toEqual(['2026-12-06 10:00:00.000 Slot finished: 2/2 workpieces']);
    one('slot-log-toggle').click();
    tick();
    expect(q('slot-log').length).toBe(0);
  });

  it('shows the four summary texts', () => {
    open(run('FAILED', { failureReason: 'Stopped by user', duration: 5 }));
    expect(textOf(one('run-summary'))).toBe('Stopped by user after 5 s');
    socket.send({ type: 'simulation', data: run('FAILED', { failureReason: 'ConveyorBelt #1: Overheated', duration: 3 }) });
    tick();
    expect(textOf(one('run-summary'))).toBe('Failed after 3 s: ConveyorBelt #1: Overheated');
  });

  it('offers Stop only while running and Restart only once ended', () => {
    open(run('RUNNING', { duration: 12 }));
    expect(textOf(one('run-summary'))).toBe('Running for 12 s');
    expect(q('run-stop').length).toBe(1);
    expect(q('run-restart').length).toBe(0);
    socket.send({ type: 'simulation', data: run('FINISHED', { duration: 13 }) });
    http.expectOne('/api/simulations/7').flush(run('FINISHED', { duration: 13 }));
    tick();
    expect(q('run-stop').length).toBe(0);
    expect(q('run-restart').length).toBe(1);
  });

  it('replaces the window of an open log from a simulationLog message and renders at most the 400 lines it gets', () => {
    open(run('RUNNING'));
    one('slot-log-toggle').click();
    const window = ['601 lines skipped', ...Array.from({ length: 399 }, (_, i) => `line ${i + 602}`)];
    socket.send({ type: 'simulationLog', data: { simulationId: 7, slotKey: 'sortingLine', lines: window } });
    tick();
    expect(q('log-line').length).toBe(400);
    expect(textOf(q('log-line')[0])).toBe('601 lines skipped');
    expect(textOf(q('log-line')[399])).toBe('line 1000');
  });

  it('stops the run through the backend', () => {
    open(run('RUNNING'));
    one('run-stop').click();
    http.expectOne({ method: 'POST', url: '/api/simulations/7/stop' }).flush(run('FAILED', { failureReason: 'Stopped by user', duration: 5 }));
    socket.send({ type: 'simulation', data: run('FAILED', { failureReason: 'Stopped by user', duration: 5 }) });
    http.expectOne('/api/simulations/7').flush(run('FAILED', { failureReason: 'Stopped by user', duration: 5 }));
    tick();
    expect(textOf(one('run-summary'))).toBe('Stopped by user after 5 s');
    expect(q('run-restart').length).toBe(1);
  });

  it('restarts an ended run and opens the new run', async () => {
    open(run('FINISHED'));
    one('run-restart').click();
    http.expectOne({ method: 'POST', url: '/api/simulations/7/restart' }).flush({ ...run('RUNNING'), simulationId: 8, duration: 0 });
    http.expectOne('/api/simulations/8').flush({ ...run('RUNNING'), simulationId: 8, duration: 0 });
    await new Promise((resolve) => setTimeout(resolve, 100)); // the old dialog finishes closing
    tick();
    expect(dialog.openDialogs.length).toBe(1);
    expect(textOf(one('run-details-id'))).toBe('8');
    expect(textOf(one('run-summary'))).toBe('Running for 0 s');
  });

  it('shows the server message when an action is refused', () => {
    open(run('RUNNING'));
    one('run-stop').click();
    http.expectOne('/api/simulations/7/stop').flush({ message: 'The simulation has ended' }, { status: 409, statusText: 'Conflict' });
    tick();
    expect(textOf(one('run-action-error'))).toBe('The simulation has ended');
  });

  it('exports the configuration as <name>.json with exactly the 13 keys', () => {
    open(run('FINISHED', { name: 'AC-5 run', machineKeys: '', config: { ...run('FINISHED').config, errorChance: 0.15, errorRecoveryTimeMs: 5000, randomSeed: 4711 } }));
    one('run-export').click();
    expect(saved.length).toBe(1);
    expect(saved[0].name).toBe('AC-5 run.json');
    const file = JSON.parse(saved[0].content);
    expect(Object.keys(file).length).toBe(13);
    expect(file).toEqual(jasmine.objectContaining({ simulationName: 'AC-5 run', simulationSpeed: 100, allMachines: true, errorChancePercent: 15, errorRecoveryTimeSec: 5, randomSeed: 4711 }));
  });

  it('offers the export also while the run is running', () => {
    open(run('RUNNING'));
    expect(q('run-export').length).toBe(1);
  });
});
