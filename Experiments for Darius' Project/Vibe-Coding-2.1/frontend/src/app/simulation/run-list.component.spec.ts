import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { FakeSocket, run, unknownStats } from '../core/testing';
import { RunDetails } from './run-details.service';
import { RunListComponent } from './run-list.component';

describe('RunListComponent', () => {
  let socket: FakeSocket;
  let fixture: ComponentFixture<RunListComponent>;
  let element: HTMLElement;
  let loader: HarnessLoader;

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({ providers: [...socket.providers(), provideNoopAnimations()] });
    fixture = TestBed.createComponent(RunListComponent);
    element = fixture.nativeElement;
    loader = TestbedHarnessEnvironment.loader(fixture);
    fixture.detectChanges();
  });

  const older = run({ simulationId: 1, name: 'b', state: 'FAILED', fullSimulation: false, countMachines: 2,
    duration: 5, totalConsumption: 120 });
  const newer = run({ simulationId: 2, name: 'a', state: 'RUNNING', startTime: '2026-01-02T03:04:06.000' });

  function load(runs = [older, newer]): void {
    socket.openAndLoad([], unknownStats(), runs);
    fixture.detectChanges();
  }

  const row = (id: number) => Array.from(element.querySelectorAll(`tr[data-run="${id}"] td`),
    cell => cell.textContent!.trim());
  const ids = () => Array.from(element.querySelectorAll('tbody tr'), each => Number(each.getAttribute('data-run')));

  async function choose(control: string, option: string): Promise<void> {
    const select = await loader.getHarness(MatSelectHarness.with({ selector: `[data-control="${control}"]` }));
    await select.clickOptions({ text: option });
  }

  it('says when it is loading and when there are no runs', () => {
    expect(element.textContent).toContain('Loading');

    load([]);

    expect(element.textContent).toContain('no runs yet');
  });

  it('shows every column of a run, the newest first', () => {
    load();

    expect(ids()).toEqual([2, 1]);
    expect(row(1)).toEqual(['1', 'b', 'failed', 'partial', '2026-01-02 03:04:05', '5', '2', '120', 'Details']);
    expect(row(2).slice(2, 4)).toEqual(['running', 'full']);
  });

  it('filters and sorts', async () => {
    load();

    await choose('sort', 'name');
    await choose('direction', 'ascending');
    expect(ids()).toEqual([2, 1]);

    await choose('direction', 'descending');
    expect(ids()).toEqual([1, 2]);

    await choose('filter', 'running');
    expect(ids()).toEqual([2]);

    await choose('filter', 'finished');
    expect(element.textContent).toContain('No run has this status');
  });

  it('opens the details of a run', () => {
    const open = spyOn(TestBed.inject(RunDetails), 'open');
    load();

    element.querySelector<HTMLButtonElement>('tr[data-run="1"] button')!.click();

    expect(open).toHaveBeenCalledOnceWith(1);
  });

  it('follows pushed changes', () => {
    load();

    socket.push({ type: 'simulation', data: { ...newer, state: 'FINISHED', duration: 3 } });
    socket.push({ type: 'simulation', data: run({ simulationId: 3, startTime: '2026-01-02T03:05:00.000' }) });
    fixture.detectChanges();

    expect(ids()).toEqual([3, 2, 1]);
    expect(row(2)[2]).toBe('finished');
    expect(row(2)[5]).toBe('3');
  });
});
