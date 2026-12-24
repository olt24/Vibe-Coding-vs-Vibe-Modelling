import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { Simulation } from '../core/models';
import { FakeSocket, run, slot, unknownStats } from '../core/testing';
import { SimulationComparisonComponent } from './simulation-comparison.component';

describe('SimulationComparisonComponent', () => {
  let socket: FakeSocket;
  let fixture: ComponentFixture<SimulationComparisonComponent>;
  let element: HTMLElement;
  let loader: HarnessLoader;

  const older = run({ simulationId: 1, name: 'older', totalConsumption: 120, machines: [slot('highBay')] });
  const newer = run({ simulationId: 2, name: 'newer', state: 'RUNNING', totalConsumption: 10,
    startTime: '2026-01-02T03:04:09.000', machines: [slot('sortingLine'), slot('highBay')] });

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({ providers: [...socket.providers(), provideNoopAnimations()] });
    create();
  });

  function create(): void {
    fixture = TestBed.createComponent(SimulationComparisonComponent);
    element = fixture.nativeElement;
    loader = TestbedHarnessEnvironment.loader(fixture);
    fixture.detectChanges();
  }

  function load(runs: Simulation[] = [older, newer]): void {
    socket.openAndLoad([], unknownStats(), runs);
    fixture.detectChanges();
  }

  const side = (index: number) => element.querySelectorAll('app-comparison-side')[index] as HTMLElement;
  const value = (index: number, key: string) => side(index).querySelector(`mat-card > dl [data-value="${key}"]`)?.textContent;
  const name = (index: number) => side(index).querySelector('[data-field="name"]')?.textContent;
  const chooser = async (index: number) => (await loader.getAllHarnesses(MatSelectHarness))[index];

  async function choose(index: number, runName: string): Promise<void> {
    await (await chooser(index)).clickOptions({ text: new RegExp(` ${runName} `) });
  }

  function expand(index: number): void {
    side(index).querySelector<HTMLButtonElement>('button[aria-expanded]')!.click();
    fixture.detectChanges();
  }

  it('offers every run on both sides, the newest first', async () => {
    load();
    const select = await chooser(1);
    await select.open();

    const options = await Promise.all((await select.getOptions()).map(option => option.getText()));

    expect(options).toEqual(['#2 · newer · running', '#1 · older · finished']);
    expect(name(0)).toBeUndefined();
  });

  it('shows two chosen runs side by side, and the same run twice if wanted', async () => {
    load();

    await choose(0, 'older');
    await choose(1, 'newer');

    expect([name(0), name(1)]).toEqual(['older', 'newer']);
    expect([value(0, 'consumption'), value(1, 'consumption')]).toEqual(['120 Wh', '10 Wh']);
    await choose(1, 'older');
    expect(name(1)).toBe('older');
  });

  it('expands each side on its own to its machines', async () => {
    load();
    await choose(0, 'older');
    await choose(1, 'newer');

    expand(1);

    expect(side(0).querySelectorAll('li').length).toBe(0);
    expect(side(1).querySelectorAll('li').length).toBe(2);
    expect(side(1).querySelector('li')!.textContent).toContain('Not started');
    expand(1);
    expect(side(1).querySelectorAll('li').length).toBe(0);
  });

  it('follows a running run', async () => {
    load();
    await choose(0, 'newer');

    socket.push({ type: 'simulation', data: { ...newer, state: 'FINISHED', totalConsumption: 33 } });
    fixture.detectChanges();

    expect(value(0, 'status')).toBe('finished');
    expect(value(0, 'consumption')).toBe('33 Wh');
  });

  it('keeps the choice and the expansion when the view is opened again', async () => {
    load();
    await choose(0, 'older');
    expand(0);

    fixture.destroy();
    create();

    expect(name(0)).toBe('older');
    expect(side(0).querySelectorAll('li').length).toBe(1);
  });

  it('says that a chosen run is gone instead of showing another of the same identifier', async () => {
    load();
    await choose(0, 'older');

    socket.push({ type: 'simulation', data: { ...older, name: 'another', startTime: '2026-03-01T00:00:00.000' } });
    fixture.detectChanges();

    expect(side(0).querySelector('[data-field="gone"]')).not.toBeNull();
    expect(name(0)).toBeUndefined();
  });

  it('says when it is loading and when there are no runs', () => {
    expect(element.textContent).toContain('Loading');

    load([]);

    expect(element.textContent).toContain('no runs yet');
  });
});
