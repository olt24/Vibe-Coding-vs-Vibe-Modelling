import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { BehaviorSubject, Subject } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { SimulationDetails, SimulationSummary } from '../core/models';
import { SimulationComparisonComponent } from './simulation-comparison.component';

function run(id: number, extra: Partial<SimulationDetails> = {}): SimulationDetails {
  const result = {
    processedPackagesCount: 2, totalPackagesCount: 2, errorCount: 1, downtimeMs: 2000, simulatedDurationMs: 9000,
    realDurationMs: 90, duration: 1, consumption: 16, throughput: 800,
  };
  const slot = { currentState: 'FINISHED', running: false, simConfig: { redPackagesCount: 1, bluePackagesCount: 1 } };
  return {
    simulationId: id, name: 'Run ' + id, state: 'FINISHED', failureReason: null, fullSimulation: false, machineKeys: '',
    startTime: '2026-12-07T10:00:0' + id, duration: 3, totalConsumption: 16, avgConsumption: 8, countMachines: 2,
    simMachines: [
      { ...slot, simMachineId: id * 10, slotKey: 'sortingLine', name: 'sortingLine', result },
      { ...slot, simMachineId: id * 10 + 1, slotKey: 'highBay', name: 'highBay', result: null },
    ],
    ...extra,
  };
}

describe('SimulationComparisonComponent', () => {
  let fake: any;
  let gets: { id: number; answer: Subject<SimulationDetails> }[];
  let fixture: ComponentFixture<SimulationComparisonComponent>;
  let root: HTMLElement;

  beforeEach(async () => {
    gets = [];
    fake = {
      simulations$: new BehaviorSubject<SimulationSummary[]>([run(1), run(2)]),
      runMessages$: new Subject<SimulationDetails>(),
      connected$: new BehaviorSubject(true),
      getSimulation: (id: number) => {
        const answer = new Subject<SimulationDetails>();
        gets.push({ id, answer });
        return answer;
      },
    };
    TestBed.configureTestingModule({
      imports: [SimulationComparisonComponent],
      providers: [provideNoopAnimations(), { provide: LiveDataService, useValue: fake }],
    });
    fixture = TestBed.createComponent(SimulationComparisonComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    root = fixture.nativeElement;
  });

  const side = (key: string) => root.querySelector(`[data-testid="side-${key}"]`) as HTMLElement;
  const value = (key: string, name: string) => side(key).querySelector(`[data-testid="value-${name}"]`)?.textContent!.trim();

  /** Chooses the option with the given position (0 is "choose a run") and answers the request. */
  function choose(key: string, option: number, answer?: SimulationDetails) {
    const select = side(key).querySelector('select')!;
    select.selectedIndex = option;
    select.dispatchEvent(new Event('change'));
    if (answer) {
      gets[gets.length - 1].answer.next(answer);
    }
    fixture.detectChanges();
  }

  it('lists the runs newest first and shows nothing before a choice', () => {
    const options = Array.from(side('left').querySelectorAll('option')).map((o) => o.textContent!.trim());
    expect(options).toEqual(['choose a run', '#2 Run 2', '#1 Run 1']);
    expect(side('left').querySelector('table')).toBeNull();
  });

  it('shows two runs side by side', () => {
    choose('left', 2, run(1));
    choose('right', 1, run(2, { state: 'RUNNING', fullSimulation: true }));
    expect(gets.map((g) => g.id)).toEqual([1, 2]);
    const shown = ['status', 'mode', 'duration', 'total', 'average', 'throughput', 'downtime', 'processed', 'errors', 'machines'];
    expect(shown.map((n) => value('left', n))).toEqual(['finished', 'partial', '3', '16', '8', '800.0', '2', '2', '1', '2']);
    expect(value('right', 'status')).toBe('running');
    expect(value('right', 'mode')).toBe('full');
  });

  it('expands and collapses the machine results of one side', () => {
    choose('left', 2, run(1));
    expect(root.querySelectorAll('[data-testid="compare-machine"]').length).toBe(0);
    const button = side('left').querySelector('[data-testid="compare-expand"]') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    const rows = Array.from(side('left').querySelectorAll('[data-testid="compare-machine"]')).map((r) =>
      Array.from(r.querySelectorAll('td')).map((c) => c.textContent!.trim()),
    );
    expect(rows).toEqual([
      ['sortingLine', '2', '1', '2000', '9000', '90', '1', '16', '800.0'],
      ['highBay', 'not started'],
    ]);
    button.click();
    fixture.detectChanges();
    expect(root.querySelectorAll('[data-testid="compare-machine"]').length).toBe(0);
  });

  it('follows pushed runs of a chosen id and keeps an ended run ended', () => {
    choose('left', 2);
    fake.runMessages$.next(run(1, { duration: 7 }));
    fake.runMessages$.next(run(2, { duration: 99 }));
    gets[0].answer.next(run(1, { state: 'RUNNING' }));
    fixture.detectChanges();
    expect(value('left', 'status')).toBe('finished');
    expect(value('left', 'duration')).toBe('7');
  });

  it('drops an answer for a run that is no longer chosen', () => {
    choose('left', 2);
    choose('left', 1);
    gets[0].answer.next(run(1));
    fixture.detectChanges();
    expect(side('left').querySelector('table')).toBeNull();
  });

  it('loads the chosen runs again after a reconnect', () => {
    choose('left', 2, run(1));
    fake.connected$.next(false);
    fake.connected$.next(true);
    expect(gets.map((g) => g.id)).toEqual([1, 1]);
  });
});
