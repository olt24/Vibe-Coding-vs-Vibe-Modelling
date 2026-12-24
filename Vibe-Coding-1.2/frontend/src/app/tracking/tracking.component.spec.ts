import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FakeSockets } from '../live/fake-socket.testing';
import { SOCKET_FACTORY } from '../live/live-connection.service';
import { activeRun, idleRun } from '../simulation/run.testing';
import { TrackingComponent } from './tracking.component';
import { trackedPackage, tracking } from './tracking.testing';

describe('TrackingComponent', () => {
  let sockets: FakeSockets;

  beforeEach(() => {
    sockets = new FakeSockets();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: SOCKET_FACTORY, useValue: sockets.factory }]
    });
  });

  function view() {
    const fixture = TestBed.createComponent(TrackingComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const clean = (node: Element | null) => node?.textContent?.replace(/\s+/g, ' ').trim();
    const text = (selector: string) => clean(element.querySelector(selector));
    const rows = () => Array.from(element.querySelectorAll('tbody tr'));
    const cells = () => rows().map((row) => Array.from(row.querySelectorAll('td')).map(clean));
    const receive = (type: string, data: unknown) => {
      sockets.latest.send(type, data);
      fixture.detectChanges();
    };
    /** Run 3 is active and its tracking is here. */
    const track = (changes = {}) => {
      receive('run', activeRun());
      receive('tracking', tracking(changes));
    };
    return { fixture, element, text, rows, cells, receive, track };
  }

  const NO_RUN = 'Package tracking is available while a run is active. No run is active. '
    + 'Start one in the simulation view.';

  it('says that it is connecting before it knows whether a run is active', () => {
    const { text, element } = view();

    expect(text('.state')).toBe('Connecting to the backend…');
    expect(element.querySelector('table, .statistics')).toBeNull();
  });

  it('says without a run that tracking is available during one, with a link to start one', () => {
    const { text, element, receive } = view();

    receive('run', idleRun());
    receive('tracking', null);

    expect(text('h1')).toBe('Package tracking');
    expect(text('.state')).toBe(NO_RUN);
    expect(element.querySelector('.state a')!.getAttribute('href')).toBe('/simulation');
    expect(element.querySelector('table, .statistics')).toBeNull();
  });

  it('lists the packages newest first with ID, colour, machine and progress', () => {
    const { cells, text, element, track } = view();

    track({
      packages: [
        trackedPackage(3, { colour: 'WHITE' }),
        trackedPackage(2, { colour: 'BLUE', machine: 'VacuumGripper01', progressPercent: 300 / 7 }),
        trackedPackage(1, { machine: 'VacuumGripper01', progressPercent: 500 / 7 }),
        trackedPackage(0, { machine: 'completed', progressPercent: 100 })
      ],
      packagesPerColour: { RED: 2, BLUE: 1, WHITE: 1 }
    });

    expect(cells()).toEqual([
      ['3', 'WHITE', 'SortingLine01', '0.0 %'],
      ['2', 'BLUE', 'VacuumGripper01', '42.9 %'],
      ['1', 'RED', 'VacuumGripper01', '71.4 %'],
      ['0', 'RED', 'completed', '100.0 %']
    ]);
    expect(text('.state')).toBe('Packages of run 3.');
    expect(text('caption')).toBe('All 4 packages created, newest first');
    const widths = Array.from(element.querySelectorAll<HTMLElement>('.bar span')).map((bar) => bar.style.width);
    expect(widths.map((width) => Math.round(parseFloat(width)))).toEqual([0, 43, 71, 100]);
    const dot = (id: number) => getComputedStyle(
      element.querySelector(`tr[data-package="${id}"] .package-swatch`)!).backgroundColor;
    expect([dot(3), dot(2), dot(1)]).toEqual(['rgb(255, 255, 255)', 'rgb(21, 101, 192)', 'rgb(211, 47, 47)']);
  });

  it('says how many packages were created when it lists only the latest of them', () => {
    const { rows, text, track } = view();

    track({
      packages: Array.from({ length: 100 }, (_, index) => trackedPackage(511 - index)),
      packagesPerColour: { RED: 200, BLUE: 112, WHITE: 200 }
    });

    expect(rows().length).toBe(100);
    expect(text('caption')).toBe('The latest 100 of 512 packages created, newest first');
  });

  it('shows the figures over all packages, "—" for the lead time before the first completion', () => {
    const { text, element, track, receive } = view();
    track({ packagesPerColour: { RED: 41, BLUE: 52, WHITE: 37 }, realThroughput: 13 });

    expect(Array.from(element.querySelectorAll('.colour-count'))
      .map((count) => count.textContent!.replace(/\s+/g, ' ').trim()))
      .toEqual(['RED 41', 'BLUE 52', 'WHITE 37']);
    expect(text('.lead-time')).toBe('—');
    expect(text('.throughput')).toBe('13.00 packages/h');
    expect(text('.note')).toBe('over the whole duration T');

    receive('tracking', tracking({ averageLeadTimeSeconds: 205.26, realThroughput: 57.605 }));

    expect(text('.lead-time')).toBe('205.3 s');
    expect(text('.throughput')).toMatch(/^57\.6[01] packages\/h$/);
  });

  it('shows a lead time of zero as a number, not as missing', () => {
    const { text, track } = view();

    track({ averageLeadTimeSeconds: 0 });

    expect(text('.lead-time')).toBe('0.0 s');
  });

  it('follows the run in the same rows', () => {
    const { rows, cells, track, receive } = view();
    track();
    const before = rows();

    receive('tracking', tracking({
      packages: [trackedPackage(2), trackedPackage(1, { machine: 'VacuumGripper02', progressPercent: 100 / 7 }),
        trackedPackage(0, { machine: 'ConveyorBelt01', progressPercent: 200 / 7 })]
    }));

    expect(cells().map((row) => row.slice(2))).toEqual([['SortingLine01', '0.0 %'], ['VacuumGripper02', '14.3 %'],
      ['ConveyorBelt01', '28.6 %']]);
    expect(rows()[1]).toBe(before[0]);
    expect(rows()[2]).toBe(before[1]);
  });

  it('waits for the tracking of the run, and never shows that of another', () => {
    const { text, element, receive, track } = view();
    receive('run', activeRun());
    expect(text('.waiting')).toBe('Waiting for its packages…');

    track();
    receive('run', activeRun({ runId: 4 }));

    expect(text('.state')).toBe('Packages of run 4.');
    expect(text('.waiting')).toBe('Waiting for its packages…');
    expect(element.querySelector('table, .statistics')).toBeNull();

    receive('tracking', tracking({ runId: 4 }));
    expect(element.querySelector('table')).not.toBeNull();
  });

  it('says again that tracking is available during a run when the run ends', () => {
    const { text, element, receive, track } = view();
    track();

    receive('run', idleRun());

    expect(text('.state')).toBe(NO_RUN);
    expect(element.querySelector('table, .statistics')).toBeNull();
  });

  it('keeps what it shows, marked as possibly outdated, while the connection is lost, and recovers', () => {
    const { fixture, text, rows, element, track, receive } = view();
    sockets.latest.open();
    track();
    expect(element.querySelector('[role=alert]')).toBeNull();

    sockets.latest.drop();
    fixture.detectChanges();

    expect(text('[role=alert]')).toContain('may be outdated');
    expect(element.querySelector('.outdated table')).not.toBeNull();
    expect(rows().length).toBe(2);

    // Reconnected: the backend sends the run first, then the rest.
    sockets.latest.open();
    receive('run', activeRun());
    receive('tracking', tracking({ packages: [trackedPackage(2)], packagesPerColour: { RED: 2, BLUE: 1, WHITE: 0 } }));

    expect(element.querySelector('[role=alert], .outdated')).toBeNull();
    expect(text('caption')).toBe('The latest 1 of 3 packages created, newest first');
    fixture.destroy();
    TestBed.resetTestingModule();
  });
});
