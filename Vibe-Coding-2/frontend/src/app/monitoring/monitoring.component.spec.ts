import { ApplicationRef } from '@angular/core';
import { ComponentFixture, discardPeriodicTasks, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { PlotlyChartComponent } from '../chart/plotly-chart.component';

import {
  activeRunStatus,
  activityOf,
  allTwins,
  FakeSocket,
  fakeSockets,
  NO_RUN,
  simulatedMachines,
  twin,
} from '../live/fake-socket.testing';
import { LiveConnectionService } from '../live/live-connection.service';
import { MACHINE_NAMES } from '../live/twin.model';
import { MonitoringComponent } from './monitoring.component';

describe('MonitoringComponent', () => {
  let sockets: FakeSocket[];
  let fixture: ComponentFixture<MonitoringComponent>;
  let page: HTMLElement;

  function open(): void {
    const fake = fakeSockets();
    sockets = fake.sockets;
    TestBed.configureTestingModule({ providers: [fake.provider, provideNoopAnimations()] });
    fixture = TestBed.createComponent(MonitoringComponent);
    page = fixture.nativeElement;
    fixture.detectChanges();
  }

  function receive(type: string, data: unknown): void {
    sockets.at(-1)!.send(type, data);
    fixture.detectChanges();
  }

  function close(): void {
    fixture.destroy();
    TestBed.inject(LiveConnectionService).ngOnDestroy();
    discardPeriodicTasks();
  }

  const cardNames = () => Array.from(page.querySelectorAll('app-machine-card h2'), (h) => h.textContent?.trim());
  const notice = () => page.querySelector('[role="status"]')?.textContent?.trim() ?? '';

  it('says that it is connecting and shows no card before the first data', fakeAsync(() => {
    open();

    expect(notice()).toBe('Connecting to the backend…');
    expect(cardNames()).toEqual([]);
    close();
  }));

  it('shows six cards in process order and says that they are live twins', fakeAsync(() => {
    open();

    receive('liveTwins', allTwins().reverse());

    expect(cardNames()).toEqual([...MACHINE_NAMES]);
    expect(page.querySelector('.source')?.textContent).toContain('Showing live twins');
    expect(notice()).toBe('');
    expect(Array.from(page.querySelectorAll('button'), (b) => b.textContent?.trim()))
      .withContext('nothing to press to fetch data, only the machine names').toEqual([...MACHINE_NAMES]);
    close();
  }));

  const nodeStates = () =>
    Array.from(page.querySelectorAll('app-line-schematic .node'), (n) => n.getAttribute('data-state'));

  it('shows no schematic before the first data', fakeAsync(() => {
    open();

    expect(page.querySelector('app-line-schematic')).toBeNull();
    close();
  }));

  it('shows the schematic with the states of the cards and keeps both up to date', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());
    const schematic = page.querySelector('app-line-schematic');
    expect(nodeStates()).toEqual(['IDLE', 'IDLE', 'IDLE', 'IDLE', 'IDLE', 'IDLE']);

    receive('liveTwins', [twin('ConveyorBelt01', { state: 'RUNNING' })]);

    const cardStates = Array.from(page.querySelectorAll('app-machine-card .state-text'), (s) => s.textContent?.trim());
    expect(nodeStates()).toEqual(['IDLE', 'IDLE', 'RUNNING', 'IDLE', 'IDLE', 'IDLE']);
    expect(cardStates).toEqual(nodeStates() as string[]);
    expect(page.querySelector('app-line-schematic')).toBe(schematic);
    close();
  }));

  const dialogs = () => Array.from(document.querySelectorAll('app-machine-details'));
  const settle = () => {
    TestBed.inject(ApplicationRef).tick();
    tick(500);
  };

  it('opens the details of the machine whose card is clicked, and closes them again', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());
    const cards = Array.from(page.querySelectorAll<HTMLElement>('app-machine-card'));

    for (const [index, machine] of MACHINE_NAMES.entries()) {
      // Messages keep the connection alive while the time passes.
      receive('activity', []);
      cards[index].querySelector<HTMLButtonElement>('h2 button')!.click();
      settle();

      expect(dialogs().length).toBe(1);
      expect(dialogs()[0].querySelector('h2')?.textContent?.trim()).toBe(machine);

      document.querySelector<HTMLButtonElement>('mat-dialog-actions button')!.click();
      settle();
      expect(dialogs().length).toBe(0);
    }
    // First, as its reconnect timers would never let flush() finish.
    TestBed.inject(LiveConnectionService).ngOnDestroy();
    flush();
    close();
  }));

  it('lets the whole card be clicked, through one real button', async () => {
    open();
    document.body.appendChild(page);
    receive('liveTwins', allTwins());
    receive('activity', [{ machineName: 'SortingLine01', samples: [true, true] }]);
    // The chart must really be there, as its layers could lie over the button.
    await Promise.all(fixture.debugElement.queryAll(By.directive(PlotlyChartComponent))
      .map((chartElement) => (chartElement.componentInstance as PlotlyChartComponent).rendered));
    expect(page.querySelector('app-machine-card .main-svg')).not.toBeNull();
    const chart = page.querySelector<HTMLElement>('app-machine-card .js-plotly-plot')!;
    chart.scrollIntoView({ block: 'center' });
    const box = chart.getBoundingClientRect();

    const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    const button = page.querySelector<HTMLButtonElement>('app-machine-card h2 button')!;

    expect(hit).toBe(button);
    expect(button.type).toBe('button');
    expect(button.tabIndex).toBe(0);
    expect(button.getAttribute('aria-haspopup')).toBe('dialog');
    expect(page.querySelectorAll('app-machine-card button').length).toBe(6);
    page.remove();
    fixture.destroy();
    TestBed.inject(LiveConnectionService).ngOnDestroy();
  });

  it('keeps up with updates every 200 ms, changing what it has instead of creating it anew', async () => {
    open();
    document.body.appendChild(page);
    const charts = () => fixture.debugElement.queryAll(By.directive(PlotlyChartComponent))
      .map((chart) => chart.componentInstance as PlotlyChartComponent);
    const drawn = () => Promise.all(charts().map((chart) => chart.rendered));
    const elements = () => Array.from(page.querySelectorAll(
      'app-machine-card, app-line-schematic, app-line-schematic .node, app-plotly-chart > div, .main-svg'));
    const samples = (update: number) => Array.from({ length: 60 }, (_, i) => (i + Math.floor(update / 5)) % 7 < 3);
    receive('liveTwins', allTwins());
    receive('activity', MACHINE_NAMES.map((machineName) => ({ machineName, samples: samples(0) })));
    await drawn();
    const before = elements();
    const created = charts();

    // 150 updates are 30 s of the backend's pushes: all six twins each time, new activity every fifth.
    const times: number[] = [];
    for (let update = 1; update <= 150; update++) {
      const start = performance.now();
      const running = update % 2 === 1;
      receive('liveTwins', MACHINE_NAMES.map((name) => twin(name, {
        state: running ? 'RUNNING' : 'IDLE',
        attributes: name.startsWith('VacuumGripper') ? { rotation: update, height: update, forward: update }
          : name === 'HighBay01' ? { horizontal: update, height: -update }
          : {},
      })));
      if (update % 5 === 0) {
        receive('activity', MACHINE_NAMES.map((machineName) => ({ machineName, samples: samples(update) })));
      }
      await drawn();
      // Makes the browser lay the page out, as it would before painting it.
      expect(page.offsetHeight).toBeGreaterThan(0);
      times.push(performance.now() - start);
    }

    times.sort((a, b) => a - b);
    const at = (share: number) => times[Math.min(times.length - 1, Math.floor(share * times.length))];
    console.log(`Update of the view: median ${at(0.5).toFixed(1)} ms, 95th percentile ${at(0.95).toFixed(1)} ms,`
      + ` longest ${at(1).toFixed(1)} ms`);
    // The next update comes after 200 ms. The bound leaves room for slow build machines.
    expect(at(0.95)).withContext('95th percentile of the time for an update, ms').toBeLessThan(100);

    expect(before.length).toBeGreaterThanOrEqual(6 + 1 + 6 + 6 + 6);
    const after = elements();
    expect(after.length).toBe(before.length);
    expect(after.every((element, i) => element === before[i])).withContext('the same elements').toBeTrue();
    expect(charts().every((chart, i) => chart === created[i])).withContext('the same chart components').toBeTrue();
    const cards = Array.from(page.querySelectorAll('app-machine-card'));
    expect(cards[5].textContent).toContain('150 counts');
    expect(cards[1].textContent).toContain('150.0°');
    expect(cards[0].textContent).toContain('IDLE');
    expect(nodeStates()).toEqual(['IDLE', 'IDLE', 'IDLE', 'IDLE', 'IDLE', 'IDLE']);
    const bars = (card: Element) => (card.querySelector('.js-plotly-plot') as HTMLElement & { data: { y: number[] }[] })
      .data[0].y;
    expect(cards.every((card) => bars(card).join('') === samples(150).map(Number).join(''))).toBeTrue();

    page.remove();
    fixture.destroy();
    TestBed.inject(LiveConnectionService).ngOnDestroy();
  });

  it('updates the existing cards instead of creating new ones', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());
    const before = Array.from(page.querySelectorAll('app-machine-card'));

    receive('liveTwins', [twin('HighBay01', { state: 'RUNNING', attributes: { horizontal: 99 } })]);
    receive('activity', [{ machineName: 'HighBay01', samples: [true] }]);

    const after = Array.from(page.querySelectorAll('app-machine-card'));
    expect(after.every((card, index) => card === before[index])).toBeTrue();
    expect(after[5].textContent).toContain('RUNNING');
    expect(after[5].textContent).toContain('99 counts');
    expect(after[5].textContent).toContain('Running in 1 of the last 1 samples');
    expect(after[0].textContent).toContain('Running in 0 of the last 0 samples');
    close();
  }));

  it('says when the connection is lost and until current values are there again', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());

    sockets[0].drop();
    fixture.detectChanges();

    expect(notice()).toContain('Connection to the backend lost. Reconnecting…');
    expect(notice()).toContain('The values shown may be out of date.');
    expect(page.querySelector('.cards')?.classList).toContain('stale');
    expect(page.querySelector('app-line-schematic')?.classList).toContain('stale');
    expect(cardNames().length).toBe(6);

    tick(1000);
    receive('liveTwins', [twin('HighBay01', { state: 'RUNNING' })]);

    expect(notice()).toBe('');
    expect(page.querySelector('.cards')?.classList).not.toContain('stale');
    expect(page.querySelector('app-line-schematic')?.classList).not.toContain('stale');
    close();
  }));

  const label = () => page.querySelector('.source')!.textContent!.replace(/\s+/g, ' ').trim();
  const cardTexts = (selector: string) =>
    Array.from(page.querySelectorAll('app-machine-card'), (card) =>
      card.querySelector(selector)!.textContent!.replace(/\s+/g, ' ').trim());
  const running = (samples: number, of: number) => `Running in ${samples} of the last ${of} samples`;

  /** Run 3 with the sorting line running and holding package 0. */
  const startedRun = () => activeRunStatus({
    machines: simulatedMachines({
      SortingLine01: { state: 'RUNNING', stateName: 'Running', heldPackage: { id: 0, colour: 'BLUE' } },
    }),
  });
  const endedRun = () => ({ ...startedRun(), running: false });

  it('shows only the simulated twins during a run, and says so', fakeAsync(() => {
    open();
    receive('run', NO_RUN);
    receive('liveTwins', allTwins());
    receive('liveTwins', [twin('ConveyorBelt01', { state: 'RUNNING' })]);
    expect(label()).toContain('Showing live twins');
    expect(page.querySelector('.source')!.classList).not.toContain('simulated');
    expect(page.querySelector('app-line-schematic .legend')).toBeNull();

    receive('run', startedRun());

    expect(label()).toContain('Showing simulated twins of run 3, not the physical machines.');
    expect(label()).not.toContain('Showing live');
    expect(page.querySelector('.source')!.classList).toContain('simulated');
    expect(page.querySelector('.source')!.getAttribute('aria-live')).toBe('polite');
    expect(cardTexts('.state-text')).toEqual(['RUNNING', 'IDLE', 'IDLE', 'IDLE', 'IDLE', 'IDLE']);
    expect(nodeStates()).toEqual(cardTexts('.state-text'));
    const summary = (card: number) => Array.from(
      page.querySelectorAll('app-machine-card')[card].querySelectorAll('dl div'),
      (row) => `${row.querySelector('dt')!.textContent!.trim()}: ${row.querySelector('dd')!.textContent!.trim()}`);
    expect(summary(0)).toEqual(['State name: Running', 'Package: 0 (BLUE)']);
    expect(summary(2)).toEqual(['State name: WaitingIncoming', 'Package: none']);
    expect(page.querySelector('.cards')!.textContent).not.toContain('Rotation');
    expect(page.querySelector('app-line-schematic .legend')!.textContent).toContain('Package 0');
    close();
  }));

  it('keeps live messages out of the view during a run and shows their values after it', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());
    receive('run', startedRun());

    receive('liveTwins', [twin('HighBay01', { state: 'RUNNING', attributes: { horizontal: 555 } })]);

    expect(cardTexts('.state-text')[5]).toBe('IDLE');
    expect(nodeStates()[5]).toBe('IDLE');
    expect(page.querySelector('.cards')!.textContent).not.toContain('555');

    receive('run', endedRun());

    expect(label()).toContain('Showing live twins');
    expect(cardTexts('.state-text')[5]).toBe('RUNNING');
    expect(cardTexts('dl')[5]).toContain('555 counts');
    expect(nodeStates()).toEqual(['IDLE', 'IDLE', 'IDLE', 'IDLE', 'IDLE', 'RUNNING']);
    expect(page.querySelector('app-line-schematic .package')).toBeNull();
    expect(page.querySelector('app-line-schematic .legend')).toBeNull();
    close();
  }));

  it('charts only the activity of the twins it shows', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());
    receive('activity', activityOf(null, [true, true, true]));
    expect(cardTexts('figcaption')[0]).toBe(running(3, 3));

    // The run, then its activity.
    receive('run', startedRun());
    expect(cardTexts('figcaption')[0]).withContext('live samples under simulated twins').toBe(running(0, 0));
    receive('activity', activityOf(2, [true, true]));
    expect(cardTexts('figcaption')[0]).withContext('samples of another run').toBe(running(0, 0));
    receive('activity', activityOf(3, [false, true]));
    expect(cardTexts('figcaption')[0]).toBe(running(1, 2));

    // The end, then the live activity again.
    receive('run', endedRun());
    expect(cardTexts('figcaption')[0]).withContext('simulated samples under live twins').toBe(running(0, 0));
    receive('activity', activityOf(null, [true, false, false, false]));
    expect(cardTexts('figcaption')[0]).toBe(running(1, 4));
    close();
  }));

  it('switches without creating its cards, charts or schematic anew', fakeAsync(() => {
    open();
    receive('liveTwins', allTwins());
    const elements = () => Array.from(page.querySelectorAll(
      'app-machine-card, app-plotly-chart, app-line-schematic, app-line-schematic .node'));
    const before = elements();

    receive('run', startedRun());
    const during = elements();
    receive('run', endedRun());

    expect(before.length).toBe(6 + 6 + 1 + 6);
    for (const [index, element] of before.entries()) {
      expect(during[index]).toBe(element);
      expect(elements()[index]).toBe(element);
    }
    close();
  }));

  it('shows the simulated twins to a view opened during a run', fakeAsync(() => {
    open();
    // In the order the backend sends them.
    receive('run', startedRun());
    receive('liveTwins', allTwins());

    expect(label()).toContain('simulated twins of run 3');
    expect(cardTexts('.state-text')[0]).toBe('RUNNING');
    expect(notice()).toBe('');
    close();
  }));

  it('keeps showing the simulated twins, marked as possibly out of date, while the connection is lost', fakeAsync(() => {
    open();
    receive('run', startedRun());
    receive('liveTwins', allTwins());

    sockets[0].drop();
    fixture.detectChanges();

    expect(label()).toContain('simulated twins of run 3');
    expect(cardTexts('.state-text')[0]).toBe('RUNNING');
    expect(page.querySelector('.cards')!.classList).toContain('stale');
    expect(page.querySelector('app-line-schematic')!.classList).toContain('stale');
    expect(notice()).toContain('may be out of date');

    // The run has ended meanwhile.
    tick(1000);
    receive('run', endedRun());
    receive('liveTwins', allTwins());

    expect(label()).toContain('Showing live twins');
    expect(page.querySelector('.cards')!.classList).not.toContain('stale');
    close();
  }));

  it('does not speak of old values when the backend was never reached', fakeAsync(() => {
    open();

    sockets[0].drop();
    fixture.detectChanges();

    expect(notice()).toContain('Connection to the backend lost');
    expect(notice()).not.toContain('out of date');
    close();
  }));
});
