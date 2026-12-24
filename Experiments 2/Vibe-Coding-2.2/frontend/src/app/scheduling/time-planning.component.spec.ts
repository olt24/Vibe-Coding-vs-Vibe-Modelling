import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { LIVE_SOCKET_FACTORY } from '../core/live-data.service';
import { HourView, ScheduleView, TimelineView } from '../core/schedule.models';
import { PLOTLY_LOADER } from '../shared/plotly';
import { FakeSocket, snapshot } from '../testing/fixtures';
import { textOf } from '../testing/setup';
import { TimePlanningComponent } from './time-planning.component';

const hour = (date: string, from: string, to: string, throughput: number, errorRate: number): HourView => ({ date, from, to, throughput, errorRate, score: throughput * (1 + errorRate / 100) });

function timelineOf(machine: string, best: HourView, second: HourView): TimelineView {
  return {
    machine, year: 2026, month: 12,
    points: Array.from({ length: 744 }, (_, i) => ({ time: `2026-12-${String(1 + Math.floor(i / 24)).padStart(2, '0')}T${String(i % 24).padStart(2, '0')}:00`, throughput: 100, errorRate: 1, score: 101 })),
    best, secondBest: second,
  };
}

const sched = (id: number, description: string, patch: Partial<ScheduleView> = {}): ScheduleView => ({
  id, description, machine: 'conveyorBelt', duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks',
  startTime: '2027-03-01T00:00', exactTimeSpecified: false, applyToMonitoring: false, nextOccurrence: null, ...patch,
});

describe('TimePlanningComponent', () => {
  let fixture: ComponentFixture<TimePlanningComponent>;
  let root: HTMLElement;
  let http: HttpTestingController;
  let plotted: { data: unknown[]; layout: Record<string, unknown> }[];

  const sorting = () => timelineOf('sortingLine', hour('2026-12-03', '02:00', '03:00', 31, 2.31), hour('2026-12-11', '04:00', '05:00', 35, 2.05));
  const highBay = () => timelineOf('highBay', hour('2026-12-09', '00:00', '01:00', 28, 2.5), hour('2026-12-20', '05:00', '06:00', 33, 2.2));

  function setup(schedules: ScheduleView[] = []): void {
    plotted = [];
    const socket = new FakeSocket();
    TestBed.configureTestingModule({
      imports: [TimePlanningComponent],
      providers: [
        provideHttpClient(), provideHttpClientTesting(), provideNoopAnimations(), { provide: LIVE_SOCKET_FACTORY, useValue: () => socket },
        {
          provide: PLOTLY_LOADER,
          useValue: () => Promise.resolve({
            react: (_r: unknown, data: unknown[], layout: Record<string, unknown>) => { plotted.push({ data, layout }); return Promise.resolve(); },
            newPlot: () => Promise.resolve(), purge: () => undefined,
          }),
        },
      ],
    });
    fixture = TestBed.createComponent(TimePlanningComponent);
    http = TestBed.inject(HttpTestingController);
    root = fixture.nativeElement;
    fixture.detectChanges();
    http.expectOne('/api/machines').flush(snapshot());
    http.expectOne('/api/stats').flush({ healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 });
    http.expectOne((r) => r.url === '/api/schedules/timeline' && r.params.get('machine') === 'sortingLine').flush(sorting());
    http.expectOne({ method: 'GET', url: '/api/schedules' }).flush(schedules);
    fixture.detectChanges();
  }

  const q = <T extends HTMLElement>(id: string) => root.querySelector(`[data-testid=${id}]`) as T;
  const all = (id: string) => Array.from(root.querySelectorAll(`[data-testid=${id}]`)) as HTMLElement[];

  afterEach(() => {
    // the view never writes: only GET requests were made
    http.verify();
  });

  it('shows the first machine at once with its two best hours', () => {
    setup();
    expect(q<HTMLSelectElement>('tp-machine').value).toBe('sortingLine');
    expect(Array.from(q<HTMLSelectElement>('tp-machine').options).map((o) => o.value)).toEqual(
      ['sortingLine', 'vacuumGripper1', 'conveyorBelt', 'vacuumGripper2', 'multiProcessing', 'highBay']);
    const best = q('tp-best');
    expect(textOf(best.querySelector('[data-testid=tp-hour-date]'))).toBe('2026-12-03');
    expect(textOf(best.querySelector('[data-testid=tp-hour-range]'))).toBe('02:00-03:00');
    expect(textOf(best.querySelector('[data-testid=tp-hour-throughput]'))).toBe('31');
    expect(textOf(best.querySelector('[data-testid=tp-hour-error]'))).toBe('2.31 %');
    const second = q('tp-second');
    expect(textOf(second.querySelector('[data-testid=tp-hour-range]'))).toBe('04:00-05:00');
    expect(textOf(second.querySelector('[data-testid=tp-hour-error]'))).toBe('2.05 %');
  });

  it('draws the timeline with 744 points and marks the best hours', async () => {
    setup();
    await fixture.whenStable();
    TestBed.inject(ApplicationRef).tick();
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(plotted.length).toBeGreaterThan(0);
    const data = plotted[plotted.length - 1].data as { x: string[]; name: string }[];
    expect(data[0].x.length).toBe(744);
    expect(data[1].x).toEqual(['2026-12-03T02:00']);
    expect(data[2].x).toEqual(['2026-12-11T04:00']);
  });

  it('loads another timeline when the machine changes', () => {
    setup();
    const select = q<HTMLSelectElement>('tp-machine');
    select.value = 'highBay';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges(); // the signal's effect makes the request
    http.expectOne((r) => r.url === '/api/schedules/timeline' && r.params.get('machine') === 'highBay').flush(highBay());
    fixture.detectChanges();
    expect(textOf(q('tp-best').querySelector('[data-testid=tp-hour-date]'))).toBe('2026-12-09');
    expect(textOf(q('tp-second').querySelector('[data-testid=tp-hour-range]'))).toBe('05:00-06:00');
  });

  it('records an applied hour as a draft without any request and does not repeat the same draft', () => {
    setup();
    expect(q('tp-no-draft')).toBeTruthy();
    q('tp-apply-best').click();
    fixture.detectChanges();
    expect(all('tp-draft').map(textOf)).toEqual(['SortingLine #1: 2026-12-03 02:00-03:00 (throughput 31, error rate 2.31 %)']);
    q('tp-apply-best').click();
    q('tp-apply-second').click();
    fixture.detectChanges();
    expect(all('tp-draft').length).toBe(2);
    expect(q('tp-no-draft')).toBeNull();
    http.expectNone((r) => r.method !== 'GET'); // nothing was sent
  });

  it('keeps the drafts of several machines apart', () => {
    setup();
    q('tp-apply-best').click();
    const select = q<HTMLSelectElement>('tp-machine');
    select.value = 'highBay';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges(); // the signal's effect makes the request
    http.expectOne((r) => r.url === '/api/schedules/timeline' && r.params.get('machine') === 'highBay').flush(highBay());
    fixture.detectChanges();
    q('tp-apply-best').click();
    fixture.detectChanges();
    expect(all('tp-draft').map((d) => textOf(d).split(':')[0])).toEqual(['SortingLine #1', 'HighBay #1']);
  });

  it('lists all schedules read-only, without edit, delete or create controls', () => {
    setup([sched(1, 'Belt check'), sched(2, 'Oil', { machine: 'highBay', exactTimeSpecified: true, applyToMonitoring: true, repeatEvery: 2, repeatUnit: 'months', duration: 1, durationUnit: 'hours' })]);
    const rows = all('tp-schedule-row');
    expect(rows.length).toBe(2);
    expect(Array.from(rows[0].querySelectorAll('td')).map(textOf)).toEqual(['Belt check', 'ConveyorBelt #1', '2027-03-01 00:00', '30 minutes', 'every 1 week', 'no', 'no']);
    expect(Array.from(rows[1].querySelectorAll('td')).map(textOf)).toEqual(['Oil', 'HighBay #1', '2027-03-01 00:00', '1 hour', 'every 2 months', 'yes', 'yes']);
    expect(root.querySelector('[data-testid=tp-schedules] button')).toBeNull();
    expect(root.querySelector('[data-testid=tp-schedules] input')).toBeNull();
  });

  it('says so without schedules', () => {
    setup();
    expect(textOf(q('tp-no-schedules'))).toBe('No schedules.');
  });
});
