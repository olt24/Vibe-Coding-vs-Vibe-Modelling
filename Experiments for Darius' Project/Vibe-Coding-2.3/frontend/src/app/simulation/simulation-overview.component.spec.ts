import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { MatDialog } from '@angular/material/dialog';
import { BehaviorSubject, of, throwError } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { SimulationRequest, SimulationSummary } from '../core/models';
import { SimulationOverviewComponent } from './simulation-overview.component';

function run(id: number, name: string, state: string, startTime: string, extra: Partial<SimulationSummary> = {}): SimulationSummary {
  return { simulationId: id, name, state, failureReason: null, fullSimulation: true, machineKeys: '', startTime, duration: 3, totalConsumption: 144, countMachines: 6, ...extra };
}

describe('SimulationOverviewComponent', () => {
  let simulations$: BehaviorSubject<SimulationSummary[]>;
  let started: SimulationRequest[];
  let startAnswer: () => any;
  let imported: string[];
  let importAnswer: () => any;
  let fixture: ComponentFixture<SimulationOverviewComponent>;
  let root: HTMLElement;

  function create(runs: SimulationSummary[]) {
    simulations$ = new BehaviorSubject<SimulationSummary[]>(runs);
    started = [];
    imported = [];
    importAnswer = () => of({});
    startAnswer = () => of(run(99, 'x', 'RUNNING', '2026-12-06T11:00:00.000'));
    TestBed.configureTestingModule({
      imports: [SimulationOverviewComponent],
      providers: [
        provideNoopAnimations(),
        {
          provide: LiveDataService,
          useValue: {
            simulations$,
            importSimulation: (content: string) => {
              imported.push(content);
              return importAnswer();
            },
            startSimulation: (r: SimulationRequest) => {
              started.push(r);
              return startAnswer();
            },
          },
        },
      ],
    });
    fixture = TestBed.createComponent(SimulationOverviewComponent);
    fixture.detectChanges();
    root = fixture.nativeElement;
  }

  const q = (id: string) => root.querySelector(`[data-testid="${id}"]`) as HTMLInputElement;
  const rows = () => Array.from(root.querySelectorAll('[data-testid="run-row"]'));
  const names = () => rows().map((r) => r.querySelector('[data-testid="run-name"]')!.textContent!.trim());

  async function type(id: string, value: string) {
    await fixture.whenStable(); // ngModel writes its initial value asynchronously
    const el = q(id);
    el.value = value;
    el.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();
  }

  async function click(id: string) {
    q(id).click();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  async function select(id: string, value: string) {
    const el = root.querySelector(`[data-testid="${id}"]`) as unknown as HTMLSelectElement;
    el.value = value;
    el.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('shows the defaults', async () => {
    create([]);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(q('field-name').value).toBe('Simulation 1');
    expect(q('field-error').value).toBe('0');
    expect(q('field-retries').value).toBe('2');
    expect(q('field-recovery').value).toBe('10');
    expect(q('field-red').value).toBe('1');
    expect(q('field-blue').value).toBe('1');
    expect(q('field-seed').value).toBe('0');
    expect(q('field-verbose').checked).toBeFalse();
    expect(q('mode-partial').checked).toBeTrue();
    expect(root.querySelectorAll('[data-testid="field-speed"] option').length).toBe(13);
    expect(root.querySelectorAll('[data-testid="machine-choices"] input:checked').length).toBe(0);
    expect(root.querySelectorAll('[data-testid="machine-choices"] input').length).toBe(6);
  });

  it('counts every run in the default name', () => {
    create([run(1, 'a', 'RUNNING', 't1'), run(2, 'b', 'FAILED', 't2'), run(3, 'c', 'FINISHED', 't3')]);
    fixture.detectChanges();
    expect(fixture.componentInstance.form.name).toBe('Simulation 4');
  });

  it('refuses a partial run without machines, shows the message and sends nothing', async () => {
    create([]);
    await click('start-button');
    expect(q('form-message').textContent).toContain('machine');
    expect(started.length).toBe(0);
  });

  it('refuses a blank name', async () => {
    create([]);
    await type('field-name', '  ');
    await click('mode-full');
    await click('start-button');
    expect(q('form-message').textContent).toContain('name');
    expect(started.length).toBe(0);
  });

  it('refuses zero workpieces and an error chance above 100', async () => {
    create([]);
    await click('mode-full');
    await type('field-red', '0');
    await type('field-blue', '0');
    await click('start-button');
    expect(q('form-message').textContent).toContain('workpiece');
    await type('field-blue', '1');
    await type('field-error', '101');
    await click('start-button');
    expect(q('form-message').textContent).toContain('error chance');
    expect(started.length).toBe(0);
  });

  it('starts a partial run with the machines in line order and resets the form', async () => {
    create([run(1, 'old', 'FINISHED', 't1')]);
    await click('machine-highBay');
    await click('machine-sortingLine');
    simulations$.next([run(1, 'old', 'FINISHED', 't1'), run(2, 'Simulation 2', 'RUNNING', 't2')]);
    await click('start-button');
    expect(started.length).toBe(1);
    expect(started[0].machineKeys).toBe('sortingLine,highBay');
    expect(started[0].allMachines).toBeFalse();
    expect(q('form-message')).toBeNull();
    expect(fixture.componentInstance.form.name).toBe('Simulation 3');
    expect(fixture.componentInstance.form.machines).toEqual([]);
  });

  it('starts a full run with an empty machineKeys', async () => {
    create([]);
    await click('mode-full');
    expect(root.querySelector('[data-testid="machine-choices"]')).toBeNull();
    await click('start-button');
    expect(started[0].allMachines).toBeTrue();
    expect(started[0].machineKeys).toBe('');
  });

  it('shows the message of the backend when it refuses', async () => {
    create([]);
    startAnswer = () => throwError(() => ({ error: { message: 'simulationName must not be blank' } }));
    await click('mode-full');
    await click('start-button');
    expect(q('form-message').textContent).toContain('simulationName must not be blank');
  });

  it('lists the runs newest first and shows every column', () => {
    create([
      run(1, 'first', 'FINISHED', '2026-12-06T10:00:01.000'),
      run(2, 'second', 'RUNNING', '2026-12-06T10:00:02.000', { fullSimulation: false, countMachines: 2, duration: 5, totalConsumption: 8 }),
    ]);
    fixture.detectChanges();
    expect(names()).toEqual(['second', 'first']);
    const cells = Array.from(rows()[0].querySelectorAll('td')).map((c) => c.textContent!.trim());
    expect(cells).toEqual(['2', 'running', 'second', '5', '2', '8', 'partial']);
  });

  it('filters and sorts', async () => {
    create([
      run(1, 'beta', 'FINISHED', '2026-12-06T10:00:01.000'),
      run(2, 'Alpha', 'FAILED', '2026-12-06T10:00:02.000'),
      run(3, 'gamma', 'RUNNING', '2026-12-06T10:00:03.000'),
    ]);
    fixture.detectChanges();
    await select('filter-status', 'failed');
    expect(names()).toEqual(['Alpha']);
    await select('filter-status', 'all');
    await select('sort-key', 'name');
    await select('sort-direction', 'asc');
    expect(names()).toEqual(['Alpha', 'beta', 'gamma']);
  });

  it('opens the details of a run from the list', () => {
    create([run(3, 'three', 'FINISHED', 't1')]);
    fixture.detectChanges();
    const open = spyOn(fixture.debugElement.injector.get(MatDialog), 'open');
    q('run-open').click();
    expect(open).toHaveBeenCalledTimes(1);
    expect((open.calls.mostRecent().args[1] as any).data).toEqual({ simulationId: 3 });
  });

  it('shows the estimate while editing and flags a long one', async () => {
    create([]);
    await fixture.whenStable();
    expect(q('estimate')).toBeNull(); // partial with no machine
    await click('mode-full');
    expect(q('estimate-plant').textContent!.trim()).toBe('89 s');
    expect(q('estimate-real').textContent!.trim()).toBe('89 s');
    expect(q('estimate-long')).toBeNull();
    await type('field-red', '20');
    expect(q('estimate-plant').textContent!.trim()).toBe('925 s');
    expect(q('estimate-long').textContent).toContain('More than 10 minutes');
    await type('field-red', '0');
    await type('field-blue', '0');
    expect(q('estimate')).toBeNull();
  });

  /** A stand-in for the file input after a file was picked. */
  const picked = (content: string) =>
    ({ files: [new File([content], 'cfg.json')], value: 'C:\\fakepath\\cfg.json' }) as unknown as HTMLInputElement;

  it('sends a picked file unchanged and clears the picker', async () => {
    create([]);
    const picker = picked('{"simulationName":"Ä"}\n');
    await fixture.componentInstance.importFile(picker);
    expect(imported).toEqual(['{"simulationName":"Ä"}\n']);
    expect(picker.value).toBe('');
    fixture.detectChanges();
    expect(q('import-message')).toBeNull();
  });

  it('shows why a file was not imported', async () => {
    create([]);
    importAnswer = () => throwError(() => ({ error: { message: 'The file is not valid JSON' } }));
    await fixture.componentInstance.importFile(picked('hello'));
    fixture.detectChanges();
    expect(q('import-message').textContent).toContain('cfg.json was not imported: The file is not valid JSON');
  });

  it('updates a row when a pushed message changes the run', () => {
    create([run(1, 'one', 'RUNNING', 't1', { duration: 0, totalConsumption: 0 })]);
    fixture.detectChanges();
    expect(rows()[0].querySelector('[data-testid="run-status"]')!.textContent!.trim()).toBe('running');
    simulations$.next([run(1, 'one', 'FINISHED', 't1', { duration: 1, totalConsumption: 144 })]);
    fixture.detectChanges();
    expect(rows()[0].querySelector('[data-testid="run-status"]')!.textContent!.trim()).toBe('finished');
    expect(rows()[0].querySelector('[data-testid="run-consumption"]')!.textContent!.trim()).toBe('144');
  });
});
