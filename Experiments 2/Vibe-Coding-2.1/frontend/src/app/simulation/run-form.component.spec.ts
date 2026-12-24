import { HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { LiveDataService } from '../core/live-data.service';
import { Simulation } from '../core/models';
import { FakeSocket, run, unknownStats } from '../core/testing';
import { RunFormComponent } from './run-form.component';

describe('RunFormComponent', () => {
  let socket: FakeSocket;
  let fixture: ComponentFixture<RunFormComponent>;
  let element: HTMLElement;
  let http: HttpTestingController;

  const twoRuns = () => [run({ simulationId: 1 }), run({ simulationId: 2 })];

  beforeEach(async () => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({ providers: [...socket.providers(), provideNoopAnimations()] });
    fixture = TestBed.createComponent(RunFormComponent);
    element = fixture.nativeElement;
    http = TestBed.inject(HttpTestingController);
    await settle();
  });

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  async function load(runs: Simulation[] = twoRuns()): Promise<void> {
    socket.openAndLoad([], unknownStats(), runs);
    await settle();
  }

  const input = (name: string) => element.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  const slot = (key: string) => element.querySelector<HTMLInputElement>(`mat-checkbox[data-slot="${key}"] input`)!;
  const message = () => element.querySelector('[role="alert"]')?.textContent?.trim();

  async function enter(name: string, value: string): Promise<void> {
    input(name).value = value;
    input(name).dispatchEvent(new Event('input'));
    await settle();
  }

  async function click(target: HTMLElement): Promise<void> {
    target.click();
    await settle();
  }

  const startButton = () => element.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const radio = (index: number) => element.querySelectorAll<HTMLInputElement>('mat-radio-button input')[index];

  it('shows the defaults and suggests a name from the number of runs', async () => {
    expect(input('simulationName').value).toBe('');

    await load();

    expect(input('simulationName').value).toBe('Simulation 3');
    expect(input('redPackagesCount').value).toBe('1');
    expect(input('errorRecoveryTimeSec').value).toBe('10');
    expect(input('maxRetriesPerPackage').value).toBe('2');
    expect(input('randomSeed').value).toBe('0');
    expect(radio(0).checked).toBeTrue();
    expect(element.querySelectorAll('mat-checkbox[data-slot] input:checked').length).toBe(0);
  });

  it('keeps a name entered before the runs are known', async () => {
    await enter('simulationName', 'mine');

    await load();

    expect(input('simulationName').value).toBe('mine');
  });

  it('refuses invalid input with a message and sends nothing', async () => {
    await load();

    await click(startButton());
    expect(message()).toContain('at least one machine');

    await click(radio(1));
    await enter('simulationName', ' ');
    await click(startButton());
    expect(message()).toContain('name');

    await enter('simulationName', 'x');
    await enter('redPackagesCount', '0');
    await enter('bluePackagesCount', '0');
    await click(startButton());
    expect(message()).toContain('no workpiece');

    await enter('bluePackagesCount', '1');
    await enter('errorChancePercent', '101');
    await click(startButton());
    expect(message()).toContain('Error chance');

    await enter('errorChancePercent', '');
    await click(startButton());
    expect(message()).toContain('Error chance');
    http.expectNone('/api/simulations');
  });

  it('offers no single machines for a full run', async () => {
    await click(radio(1));

    expect(slot('highBay').disabled).toBeTrue();
  });

  it('sends the machines in line order, adds the run and suggests the next name', async () => {
    await load();
    await click(slot('highBay'));
    await click(slot('sortingLine'));

    await click(startButton());

    const request = http.expectOne('/api/simulations');
    expect(request.request.method).toBe('POST');
    expect(request.request.body.machineKeys).toBe('sortingLine,highBay');
    expect(request.request.body.simulationName).toBe('Simulation 3');
    expect(startButton().disabled).toBeTrue();
    request.flush(run({ simulationId: 3, state: 'RUNNING' }));
    await settle();

    let known = 0;
    TestBed.inject(LiveDataService).runs$.subscribe(runs => (known = runs!.length));
    expect(known).toBe(3);
    expect(input('simulationName').value).toBe('Simulation 4');
    expect(slot('highBay').checked).withContext('the configuration is kept').toBeTrue();
    expect(startButton().disabled).toBeFalse();
    expect(message()).toBeUndefined();
  });

  it('keeps a name of the user, and shows why the backend refused a run', async () => {
    await load();
    await click(radio(1));
    await enter('simulationName', 'mine');

    await click(startButton());
    http.expectOne('/api/simulations').flush({ message: 'The batch is too large' },
      { status: 400, statusText: 'Bad Request' });
    await settle();

    expect(message()).toBe('The batch is too large');
    expect(input('simulationName').value).toBe('mine');

    await click(startButton());
    http.expectOne('/api/simulations').error(new ProgressEvent('error'));
    await settle();
    expect(message()).toContain('did not answer');
  });

  const estimate = (field: string) => element.querySelector(`[data-field="${field}"]`)?.textContent?.trim();

  it('shows the estimate, follows the edits and flags a long run', async () => {
    expect(estimate('estimate')).toBeUndefined();

    await click(radio(1));
    expect(estimate('plant')).toBe('89 s (1 min 29 s)');
    expect(estimate('real')).toBe('89 s (1 min 29 s)');
    expect(estimate('long')).toBeUndefined();

    await enter('redPackagesCount', '9');
    expect(estimate('plant')).toBe('441 s (7 min 21 s)');
    await enter('redPackagesCount', '100');
    expect(estimate('long')).toContain('more than 10 minutes');

    await enter('errorChancePercent', '');
    expect(estimate('estimate')).toBeUndefined();
    expect(estimate('long')).toBeUndefined();
    await enter('errorChancePercent', '0');
    await enter('redPackagesCount', '0');
    await enter('bluePackagesCount', '0');
    expect(estimate('estimate')).toBeUndefined();
  });

  it('estimates a partial run from its machines and the speed', async () => {
    await click(slot('multiProcessing'));
    await enter('redPackagesCount', '10');
    await enter('bluePackagesCount', '10');
    await enter('errorChancePercent', '10');
    element.querySelector<HTMLElement>('mat-select[name="packageOrder"]')!.click();
    await settle();
    await click(Array.from(document.querySelectorAll<HTMLElement>('mat-option')).find(
      option => option.textContent!.trim() === 'RANDOM')!);
    element.querySelector<HTMLElement>('mat-select[name="simulationSpeed"]')!.click();
    await settle();
    await click(Array.from(document.querySelectorAll<HTMLElement>('mat-option')).find(
      option => option.textContent!.trim() === '100 ×')!);

    expect(estimate('plant')).toBe('420 s (7 min)');
    expect(estimate('real')).toBe('4.2 s');
  });

  it('restores the defaults on reset', async () => {
    await load();
    await enter('simulationName', 'mine');
    await enter('redPackagesCount', '9');
    await click(slot('highBay'));

    await click(element.querySelector<HTMLButtonElement>('button[type="button"].mat-mdc-button')!);

    expect(input('simulationName').value).toBe('Simulation 3');
    expect(input('redPackagesCount').value).toBe('1');
    expect(slot('highBay').checked).toBeFalse();
  });
});
