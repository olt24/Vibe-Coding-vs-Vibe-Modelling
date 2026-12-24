import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { LIVE_SOCKET_FACTORY } from '../core/live-data.service';
import { SimulationSummary } from '../core/simulation.models';
import { FakeSocket, snapshot } from '../testing/fixtures';
import { textOf } from '../testing/setup';
import { SimulationOverviewComponent } from './simulation-overview.component';

function summary(id: number, name: string, state: string, patch: Partial<SimulationSummary> = {}): SimulationSummary {
  return {
    simulationId: id, name, state, failureReason: '', fullSimulation: true, machineKeys: '', startTime: '2026-12-06T10:00:00',
    duration: 1, totalConsumption: 144, avgConsumption: 24, countMachines: 6, ...patch,
  };
}

describe('SimulationOverviewComponent', () => {
  let fixture: ComponentFixture<SimulationOverviewComponent>;
  let root: HTMLElement;
  let http: HttpTestingController;
  let socket: FakeSocket;

  function setup(runs: SimulationSummary[] = []): void {
    socket = new FakeSocket();
    TestBed.configureTestingModule({
      imports: [SimulationOverviewComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideNoopAnimations(), { provide: LIVE_SOCKET_FACTORY, useValue: () => socket }],
    });
    fixture = TestBed.createComponent(SimulationOverviewComponent);
    http = TestBed.inject(HttpTestingController);
    root = fixture.nativeElement;
    fixture.detectChanges();
    http.expectOne('/api/machines').flush(snapshot());
    http.expectOne('/api/stats').flush({ healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 });
    http.expectOne('/api/simulations').flush(runs);
    fixture.detectChanges();
  }

  const q = <T extends HTMLElement>(id: string) => root.querySelector(`[data-testid=${id}]`) as T;
  const rows = () => Array.from(root.querySelectorAll('[data-testid=run-row]'));
  const names = () => rows().map((r) => textOf(r.querySelector('[data-testid=run-name]')));

  function type(id: string, value: string): void {
    const el = q<HTMLInputElement>(id);
    el.value = value;
    el.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  function check(id: string, on: boolean): void {
    const el = q<HTMLInputElement>(id);
    el.checked = on;
    el.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  function choose(id: string, value: string): void {
    const el = q<HTMLSelectElement>(id);
    el.value = value;
    el.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  function start(): void {
    q('form-start').click();
    fixture.detectChanges();
  }

  afterEach(() => http.verify());

  it('shows the defaults of Table 3.3 and "Simulation 1" without runs', () => {
    setup();
    expect(q<HTMLInputElement>('form-name').value).toBe('Simulation 1');
    expect(q<HTMLSelectElement>('form-speed').value).toBe('1');
    expect(Array.from(q<HTMLSelectElement>('form-speed').options).map((o) => o.value))
      .toEqual(['1', '2', '5', '10', '20', '50', '100', '200', '500', '1000', '2000', '5000', '10000']);
    expect(q<HTMLInputElement>('form-error-chance').value).toBe('0');
    expect(q<HTMLInputElement>('form-nonrecoverable').value).toBe('0');
    expect(q<HTMLInputElement>('form-retries').value).toBe('2');
    expect(q<HTMLInputElement>('form-recovery').value).toBe('10');
    expect(q<HTMLInputElement>('form-red').value).toBe('1');
    expect(q<HTMLInputElement>('form-blue').value).toBe('1');
    expect(q<HTMLSelectElement>('form-order').value).toBe('COLOR_SORTED');
    expect(q<HTMLInputElement>('form-seed').value).toBe('0');
    expect(q<HTMLInputElement>('form-verbose').checked).toBeFalse();
    expect(q<HTMLInputElement>('form-full').checked).toBeFalse();
    expect(root.querySelectorAll('[data-testid^=form-machine-]').length).toBe(6);
    expect(root.querySelectorAll('[data-testid^=form-machine-]:checked').length).toBe(0);
    expect(q('run-empty')).toBeTruthy();
  });

  it('counts the known runs for the default name', () => {
    setup([summary(1, 'a', 'FINISHED'), summary(2, 'b', 'FAILED'), summary(3, 'c', 'RUNNING')]);
    expect(q<HTMLInputElement>('form-name').value).toBe('Simulation 4');
  });

  it('refuses a blank name with a message and sends nothing', () => {
    setup();
    type('form-name', '  ');
    start();
    expect(textOf(q('form-error'))).toContain('name');
    http.expectNone({ method: 'POST', url: '/api/simulations' });
    expect(rows().length).toBe(0);
  });

  it('refuses zero workpieces, a chance above 100 % and a partial run without machines', () => {
    setup();
    check('form-full', true);
    type('form-red', '0');
    type('form-blue', '0');
    start();
    expect(textOf(q('form-error'))).toContain('At least one workpiece');
    type('form-red', '1');
    type('form-error-chance', '101');
    start();
    expect(textOf(q('form-error'))).toContain('error chance');
    type('form-error-chance', '0');
    check('form-full', false);
    start();
    expect(textOf(q('form-error'))).toContain('Select at least one machine');
    http.expectNone({ method: 'POST', url: '/api/simulations' });
  });

  it('starts a full run with the chosen speed and shows it at once; the default name moves on', () => {
    setup();
    choose('form-speed', '100');
    check('form-full', true);
    start();
    expect(q('form-error')).toBeNull();
    const req = http.expectOne({ method: 'POST', url: '/api/simulations' });
    expect(req.request.body).toEqual(jasmine.objectContaining({
      simulationName: 'Simulation 1', simulationSpeed: 100, allMachines: true, machineKeys: '', redPackagesCount: 1,
      bluePackagesCount: 1, errorRecoveryTimeSec: 10, maxRetriesPerPackage: 2, packageOrder: 'COLOR_SORTED', randomSeed: 0,
    }));
    req.flush(summary(1, 'Simulation 1', 'RUNNING', { duration: 0, totalConsumption: 0 }));
    fixture.detectChanges();
    expect(rows().length).toBe(1);
    expect(q<HTMLInputElement>('form-name').value).toBe('Simulation 2');
  });

  it('sends the selected machines in line order for a partial run', () => {
    setup();
    check('form-machine-highBay', true);
    check('form-machine-sortingLine', true);
    start();
    const req = http.expectOne({ method: 'POST', url: '/api/simulations' });
    expect(req.request.body.machineKeys).toBe('sortingLine,highBay');
    expect(req.request.body.allMachines).toBeFalse();
    req.flush({ message: 'x' }, { status: 400, statusText: 'Bad Request' });
    fixture.detectChanges();
    expect(textOf(q('form-error'))).toBe('x');
    expect(rows().length).toBe(0);
  });

  it('lists every column of a run', () => {
    setup([summary(5, 'AC-5', 'FINISHED')]);
    const cells = ['run-id', 'run-status', 'run-name', 'run-duration', 'run-machines', 'run-consumption', 'run-mode'];
    expect(cells.map((c) => textOf(rows()[0].querySelector(`[data-testid=${c}]`)))).toEqual(['5', 'finished', 'AC-5', '1', '6', '144', 'full']);
  });

  it('shows the newest run first, filters by status and sorts', () => {
    setup([summary(1, 'b', 'FINISHED'), summary(2, 'A', 'FAILED', { fullSimulation: false }), summary(3, 'c', 'RUNNING')]);
    expect(names()).toEqual(['c', 'A', 'b']);
    expect(textOf(rows()[1].querySelector('[data-testid=run-mode]'))).toBe('partial');
    choose('filter-status', 'failed');
    expect(names()).toEqual(['A']);
    choose('filter-status', 'all');
    choose('sort-key', 'name');
    expect(names()).toEqual(['c', 'b', 'A']);
    q('sort-direction').click();
    fixture.detectChanges();
    expect(names()).toEqual(['A', 'b', 'c']);
    choose('sort-key', 'status');
    expect(names()).toEqual(['c', 'b', 'A']);
  });

  it('updates a row from a push message without reload', () => {
    setup([summary(1, 'AC-5', 'RUNNING', { duration: 0, totalConsumption: 0, countMachines: 6 })]);
    expect(textOf(rows()[0].querySelector('[data-testid=run-status]'))).toBe('running');
    socket.send({ type: 'simulation', data: summary(1, 'AC-5', 'FINISHED') });
    fixture.detectChanges();
    expect(textOf(rows()[0].querySelector('[data-testid=run-status]'))).toBe('finished');
    expect(textOf(rows()[0].querySelector('[data-testid=run-consumption]'))).toBe('144');
    socket.send({ type: 'simulation', data: summary(2, 'new', 'RUNNING') });
    fixture.detectChanges();
    expect(rows().length).toBe(2);
  });

  it('opens the details dialog of a run when its row is selected', () => {
    setup([summary(1, 'a', 'FINISHED'), summary(2, 'b', 'FINISHED')]);
    rows()[1].dispatchEvent(new Event('click'));
    http.expectOne('/api/simulations/1').flush({ ...summary(1, 'a', 'FINISHED'), config: { redPackagesCount: 1, bluePackagesCount: 1 }, machines: [] });
    expect(TestBed.inject(MatDialog).openDialogs.length).toBe(1);
    TestBed.inject(MatDialog).closeAll();
  });

  async function pick(name: string, content: string): Promise<void> {
    const input = q<HTMLInputElement>('import-file');
    const transfer = new DataTransfer();
    transfer.items.add(new File([content], name, { type: 'application/json' }));
    input.files = transfer.files;
    input.dispatchEvent(new Event('change'));
    await new Promise((resolve) => setTimeout(resolve, 150)); // File.text() is asynchronous
    fixture.detectChanges();
  }

  it('starts a run at once from a valid configuration file', async () => {
    setup();
    await pick('c.json', JSON.stringify({ simulationName: 'imported', simulationSpeed: 3, allMachines: true }));
    const req = http.expectOne({ method: 'POST', url: '/api/simulations' });
    expect(req.request.body).toEqual(jasmine.objectContaining({
      simulationName: 'imported', simulationSpeed: 3, allMachines: true, maxRetriesPerPackage: 2, redPackagesCount: 1,
      bluePackagesCount: 1, errorRecoveryTimeSec: 0, packageOrder: 'COLOR_SORTED', randomSeed: 0, verboseLog: false,
    }));
    req.flush(summary(1, 'imported', 'RUNNING'));
    fixture.detectChanges();
    expect(rows().length).toBe(1);
    expect(q('import-error')).toBeNull();
  });

  it('refuses an invalid file with the reason and starts nothing', async () => {
    setup([summary(1, 'a', 'FINISHED')]);
    await pick('bad.json', 'this is not json');
    expect(textOf(q('import-error'))).toContain('bad.json');
    expect(textOf(q('import-error'))).toContain('not valid JSON');
    await pick('zero.json', JSON.stringify({ simulationName: 'x', simulationSpeed: 0, allMachines: true }));
    expect(textOf(q('import-error'))).toContain('speed');
    await pick('empty.json', JSON.stringify({ simulationSpeed: 5, allMachines: true }));
    expect(textOf(q('import-error'))).toContain('name');
    http.expectNone({ method: 'POST', url: '/api/simulations' });
    expect(rows().length).toBe(1);
  });

  // ---- estimate ----

  const estimateText = (id: string) => textOf(q(id));

  it('estimates 89 s plant and 89 s real for the AC-5 setup at speed 1', () => {
    setup();
    expect(q('estimate')).toBeNull(); // a partial run without a machine
    check('form-full', true);
    expect(estimateText('estimate-plant')).toBe('89 s');
    expect(estimateText('estimate-real')).toBe('89 s');
    expect(q('estimate-warning')).toBeNull();
  });

  it('estimates 420 s plant and 4.2 s real for the second AC-11 setup and follows every edit', () => {
    setup();
    check('form-machine-multiProcessing', true);
    type('form-red', '10');
    type('form-blue', '10');
    choose('form-order', 'RANDOM');
    type('form-error-chance', '10');
    type('form-recovery', '10');
    choose('form-speed', '100');
    expect(estimateText('estimate-plant')).toBe('420 s (7.0 min)');
    expect(estimateText('estimate-real')).toBe('4.2 s');
    choose('form-speed', '1');
    expect(estimateText('estimate-real')).toBe('420 s (7.0 min)');
    type('form-error-chance', '0');
    expect(estimateText('estimate-plant')).toBe('240 s (4.0 min)');
  });

  it('flags an estimated real time above 10 minutes', () => {
    setup();
    check('form-machine-conveyorBelt', true);
    type('form-red', '150');
    type('form-blue', '0');
    expect(estimateText('estimate-real')).toBe('600 s (10.0 min)');
    expect(q('estimate-warning')).toBeNull();
    type('form-red', '151');
    expect(textOf(q('estimate-warning'))).toContain('above 10 minutes');
    choose('form-speed', '2');
    expect(q('estimate-warning')).toBeNull();
  });

  it('shows no estimate without a workpiece, without a machine or with an invalid number', () => {
    setup();
    check('form-full', true);
    expect(q('estimate')).not.toBeNull();
    type('form-red', '0');
    type('form-blue', '0');
    expect(q('estimate')).toBeNull();
    type('form-red', '1');
    expect(q('estimate')).not.toBeNull();
    type('form-error-chance', '');
    expect(q('estimate')).toBeNull();
    type('form-error-chance', '101');
    expect(q('estimate')).toBeNull();
    type('form-error-chance', '0');
    check('form-full', false);
    expect(q('estimate')).toBeNull();
    check('form-machine-highBay', true);
    expect(q('estimate')).not.toBeNull();
  });
});
