import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { LIVE_SOCKET_FACTORY } from '../core/live-data.service';
import { SimulationDetails, SimulationMachine, SimulationSummary } from '../core/simulation.models';
import { FakeSocket, snapshot } from '../testing/fixtures';
import { textOf } from '../testing/setup';
import { SimulationComparisonComponent } from './simulation-comparison.component';

const KEYS = ['sortingLine', 'vacuumGripper-1', 'conveyorBelt', 'vacuumGripper-2', 'multiProcessing', 'highBay'];
const PLANT = [9000, 14000, 8000, 14000, 28500, 23200];

function ac5(id: number, name: string, patch: Partial<SimulationDetails> = {}): SimulationDetails {
  const machines: SimulationMachine[] = KEYS.map((key, i) => ({
    id: i, name: key, slotKey: key, slotIndex: i, currentState: 'INITIALIZED_IDLE', running: false, actionLog: [],
    result: { machineName: key, processedPackagesCount: 2, errorCount: 0, downtimeMs: 0, simulatedDurationMs: PLANT[i], realDurationMs: 90 + i, consumption: 24, throughput: 7_200_000 / PLANT[i], duration: 1 },
  }));
  return {
    simulationId: id, name, state: 'FINISHED', failureReason: '', fullSimulation: true, machineKeys: '', startTime: '', duration: 1,
    totalConsumption: 144, avgConsumption: 24, countMachines: 6,
    config: { speedModifier: 100, errorChance: 0, nonRecoverableErrorChance: 0, maxRetriesPerPackage: 2, errorRecoveryTimeMs: 0, randomSeed: 1, redPackagesCount: 1, bluePackagesCount: 1, packageOrder: 'COLOR_SORTED', verboseLog: false },
    machines, ...patch,
  };
}

const summaryOf = (d: SimulationDetails): SimulationSummary => ({ ...d });

describe('SimulationComparisonComponent', () => {
  let fixture: ComponentFixture<SimulationComparisonComponent>;
  let root: HTMLElement;
  let http: HttpTestingController;
  let socket: FakeSocket;

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({
      imports: [SimulationComparisonComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideNoopAnimations(), { provide: LIVE_SOCKET_FACTORY, useValue: () => socket }],
    });
    fixture = TestBed.createComponent(SimulationComparisonComponent);
    http = TestBed.inject(HttpTestingController);
    root = fixture.nativeElement;
    fixture.detectChanges();
    http.expectOne('/api/machines').flush(snapshot());
    http.expectOne('/api/stats').flush({ healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 });
    http.expectOne('/api/simulations').flush([summaryOf(ac5(1, 'first')), summaryOf(ac5(2, 'second', { state: 'FAILED', failureReason: 'x', fullSimulation: false }))]);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  const q = (id: string, side?: string) => root.querySelector(`${side ? `[data-testid=compare-side-${side}] ` : ''}[data-testid=${id}]`) as HTMLElement;
  const all = (id: string, side: string) => Array.from(root.querySelectorAll(`[data-testid=compare-side-${side}] [data-testid=${id}]`)) as HTMLElement[];

  function choose(side: string, id: number, details: SimulationDetails): void {
    const select = q(`compare-select-${side}`) as HTMLSelectElement;
    select.value = String(id);
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    http.expectOne(`/api/simulations/${id}`).flush(details);
    fixture.detectChanges();
  }

  it('lists all runs in both selects and shows no panel content before a choice', () => {
    for (const side of ['a', 'b']) {
      expect(Array.from((q(`compare-select-${side}`) as HTMLSelectElement).options).map((o) => textOf(o))).toEqual(['Choose a run', '#1 first', '#2 second']);
      expect(q('compare-empty', side)).toBeTruthy();
    }
  });

  it('shows the AC-5 values of a finished run in its panel', () => {
    choose('a', 1, ac5(1, 'first'));
    const t = (id: string) => textOf(q(id, 'a'));
    expect(t('metric-status')).toBe('finished');
    expect(t('metric-mode')).toBe('full');
    expect(t('metric-duration')).toBe('1 s');
    expect(t('metric-consumption')).toBe('144 Wh');
    expect(t('metric-average-consumption')).toBe('24 Wh');
    expect(t('metric-throughput')).toBe('548.6 pkg/h');
    expect(t('metric-downtime')).toBe('0 s');
    expect(t('metric-processed')).toBe('12');
    expect(t('metric-errors')).toBe('0');
    expect(t('metric-machines')).toBe('6');
    expect(q('compare-empty', 'b')).toBeTruthy();
  });

  it('shows two runs side by side', () => {
    choose('a', 1, ac5(1, 'first'));
    choose('b', 2, ac5(2, 'second', { state: 'FAILED', failureReason: 'x', fullSimulation: false, totalConsumption: 10 }));
    expect(textOf(q('compare-title', 'a'))).toBe('#1 first');
    expect(textOf(q('compare-title', 'b'))).toBe('#2 second');
    expect(textOf(q('metric-status', 'b'))).toBe('failed');
    expect(textOf(q('metric-mode', 'b'))).toBe('partial');
    expect(textOf(q('metric-consumption', 'a'))).toBe('144 Wh');
    expect(textOf(q('metric-consumption', 'b'))).toBe('10 Wh');
  });

  it('expands to the six machine rows and collapses again', () => {
    choose('a', 1, ac5(1, 'first'));
    expect(q('machine-results', 'a')).toBeNull();
    q('machines-toggle', 'a').click();
    fixture.detectChanges();
    const rows = all('machine-result-row', 'a');
    expect(rows.map((r) => r.dataset['slot'])).toEqual(KEYS);
    expect(Array.from(rows[0].querySelectorAll('td')).map(textOf)).toEqual(['sortingLine (sortingLine)', '2', '0', '0', '9000', '90', '1', '24', '800.0']);
    expect(q('machine-results', 'b')).toBeNull();
    q('machines-toggle', 'a').click();
    fixture.detectChanges();
    expect(q('machine-results', 'a')).toBeNull();
  });

  it('updates a running run live', () => {
    choose('a', 1, ac5(1, 'first', { state: 'RUNNING', totalConsumption: 10, duration: 0 }));
    expect(textOf(q('metric-status', 'a'))).toBe('running');
    socket.send({ type: 'simulation', data: { ...ac5(1, 'first'), machines: ac5(1, 'first').machines.map((m) => ({ ...m, actionLog: null })) } });
    http.expectOne('/api/simulations/1').flush(ac5(1, 'first')); // the reload after the end
    fixture.detectChanges();
    expect(textOf(q('metric-status', 'a'))).toBe('finished');
    expect(textOf(q('metric-consumption', 'a'))).toBe('144 Wh');
  });

  it('stops following the old run when another one is chosen', () => {
    choose('a', 1, ac5(1, 'first'));
    choose('a', 2, ac5(2, 'second', { totalConsumption: 55 }));
    expect(textOf(q('compare-title', 'a'))).toBe('#2 second');
    socket.send({ type: 'simulation', data: { ...ac5(1, 'first'), totalConsumption: 999 } });
    fixture.detectChanges();
    expect(textOf(q('metric-consumption', 'a'))).toBe('55 Wh');
  });

  it('can show the same run on both sides', () => {
    choose('a', 1, ac5(1, 'first'));
    choose('b', 1, ac5(1, 'first'));
    expect(textOf(q('metric-throughput', 'b'))).toBe('548.6 pkg/h');
  });
});
