import { HttpTestingController } from '@angular/common/http/testing';
import { Component, Input } from '@angular/core';
import { ComponentFixture, TestBed, discardPeriodicTasks, fakeAsync, tick } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { Timeline } from '../core/models';
import { FakeSocket } from '../core/testing';
import { PlotComponent } from '../shared/plot.component';
import { TimePlanningComponent } from './time-planning.component';
import { listed } from './testing';
import { HOUR_COLOURS, dateOf, errorRateText, rangeOf, timelineChart } from './timeline-chart';

/** Stands for the chart: a real one starts timers of its own, which these tests have nothing to do with. */
@Component({ selector: 'app-plot', standalone: true, template: '' })
class NoPlotComponent {
  @Input() data: unknown;
  @Input() layout: unknown;
}

function timeline(changes: Partial<Timeline> = {}): Timeline {
  return {
    machine: 'highBay',
    year: 2026,
    month: 3,
    points: [
      { time: '2026-03-01T00:00', throughput: 70, errorRate: 2.1 },
      { time: '2026-03-01T01:00', throughput: 40, errorRate: 1.5 },
      { time: '2026-03-01T02:00', throughput: 55, errorRate: 2.25 }
    ],
    best: { start: '2026-03-01T01:00', end: '2026-03-01T02:00', throughput: 40, errorRate: 1.5, score: 40.6 },
    secondBest: { start: '2026-03-01T02:00', end: '2026-03-01T03:00', throughput: 55, errorRate: 2.25, score: 56.2 },
    ...changes
  };
}

describe('timeline chart', () => {
  it('draws the throughput and marks the two suggested hours', () => {
    const chart = timelineChart(timeline());

    expect(chart.data[0]['y']).toEqual([70, 40, 55]);
    expect(chart.data[0]['x']).toEqual(['2026-03-01T00:00', '2026-03-01T01:00', '2026-03-01T02:00']);
    expect(chart.data[1]['x']).toEqual(['2026-03-01T01:00', '2026-03-01T02:00']);
    expect(chart.data[1]['y']).toEqual([40, 55]);
    expect((chart.data[1]['marker'] as { color: string[] }).color).toEqual(HOUR_COLOURS);
  });

  it('writes an hour as date, range and error rate', () => {
    const { best } = timeline();

    expect(dateOf(best)).toBe('2026-03-01');
    expect(rangeOf(best)).toBe('01:00–02:00');
    expect(errorRateText(1.5)).toBe('1.50 %');
  });
});

describe('TimePlanningComponent', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<TimePlanningComponent>;
  let element: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [...new FakeSocket().providers(), provideNoopAnimations()] });
    TestBed.overrideComponent(TimePlanningComponent, {
      remove: { imports: [PlotComponent] },
      add: { imports: [NoPlotComponent] }
    });
    http = TestBed.inject(HttpTestingController);
  });

  function settle(): void {
    fixture.detectChanges();
    tick(0);
    fixture.detectChanges();
  }

  /** Opens the view and answers the first load of the schedules. */
  function open(schedules = [listed()]): void {
    fixture = TestBed.createComponent(TimePlanningComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
    tick(0);
    http.expectOne(request => request.url === '/api/schedules' && request.method === 'GET').flush(schedules);
    settle();
  }

  function pick(label: string): void {
    element.querySelector<HTMLElement>('mat-select')!.click();
    settle();
    Array.from(document.querySelectorAll<HTMLElement>('mat-option'))
      .find(option => option.textContent!.trim() === label)!.click();
    settle();
  }

  const field = (name: string, within = '') =>
    element.querySelector(`${within} [data-field="${name}"]`)?.textContent?.replace(/\s+/g, ' ').trim();

  function done(): void {
    fixture.destroy();
    discardPeriodicTasks();
  }

  it('asks to pick a machine, then shows its timeline and best hours', fakeAsync(() => {
    open();
    expect(element.textContent).toContain('Pick a machine');

    pick('HighBay #1');
    const request = http.expectOne(each => each.url === '/api/schedules/timeline');
    expect(request.request.params.get('machine')).toBe('highBay');
    request.flush(timeline());
    settle();

    expect(element.querySelector('h2')!.textContent).toBe('2026-03');
    expect(field('date', '[data-hour="best"]')).toBe('2026-03-01');
    expect(field('range', '[data-hour="best"]')).toBe('01:00–02:00');
    expect(field('throughput', '[data-hour="best"]')).toBe('40');
    expect(field('errorRate', '[data-hour="best"]')).toBe('1.50 %');
    expect(field('range', '[data-hour="secondBest"]')).toBe('02:00–03:00');
    expect(field('errorRate', '[data-hour="secondBest"]')).toBe('2.25 %');
    done();
  }));

  it('lists all schedules without any action to change them', fakeAsync(() => {
    open([listed(), listed({ id: 2, description: 'Lube', machine: 'highBay', nextOccurrence: null })]);

    const rows = Array.from(element.querySelectorAll('[data-section="schedules"] tbody tr'),
      row => Array.from(row.querySelectorAll('td'), cell => cell.textContent!.trim()).join(' | '));
    expect(rows).toEqual([
      'ConveyorBelt #1 | Belt check | 2026-03-04 00:00 | 30 minutes | 2026-03-11 00:00',
      'HighBay #1 | Lube | 2026-03-04 00:00 | 30 minutes | –'
    ]);
    expect(element.querySelectorAll('[data-section="schedules"] button, [data-section="schedules"] a').length).toBe(0);
    done();
  }));

  it('notes an applied hour as a draft and sends nothing', fakeAsync(() => {
    open();
    pick('HighBay #1');
    http.expectOne(each => each.url === '/api/schedules/timeline').flush(timeline());
    settle();
    expect(element.querySelector('[data-section="drafts"]')!.textContent).toContain('No drafts');

    element.querySelector<HTMLButtonElement>('[data-hour="secondBest"] [data-action="apply"]')!.click();
    settle();
    element.querySelector<HTMLButtonElement>('[data-hour="secondBest"] [data-action="apply"]')!.click();
    settle();

    const drafts = Array.from(element.querySelectorAll('[data-field="draft"]'), each => each.textContent!.replace(/\s+/g, ' ').trim());
    expect(drafts).toEqual(['HighBay #1 2026-03-01, 02:00–03:00, throughput 55, error rate 2.25 %']);
    http.expectNone(request => request.method !== 'GET');
    http.verify();
    done();
  }));

  it('starts without drafts every time it is opened', fakeAsync(() => {
    open();
    pick('HighBay #1');
    http.expectOne(each => each.url === '/api/schedules/timeline').flush(timeline());
    settle();
    element.querySelector<HTMLButtonElement>('[data-action="apply"]')!.click();
    settle();
    expect(element.querySelectorAll('[data-field="draft"]').length).toBe(1);
    done();

    open();
    expect(element.querySelectorAll('[data-field="draft"]').length).toBe(0);
    done();
  }));

  it('says when the timeline cannot be loaded and ignores an answer for an earlier pick', fakeAsync(() => {
    open();
    pick('HighBay #1');
    const first = http.expectOne(each => each.url === '/api/schedules/timeline');
    pick('SortingLine #1');
    http.expectOne(each => each.url === '/api/schedules/timeline').flush(timeline({ machine: 'sortingLine' }));
    first.flush(timeline({ machine: 'highBay', month: 4 }));
    settle();
    expect(element.querySelector('h2')!.textContent).toBe('2026-03');

    pick('ConveyorBelt #1');
    http.expectOne(each => each.url === '/api/schedules/timeline').flush('down', { status: 500, statusText: 'Error' });
    settle();
    expect(element.querySelector('[role="alert"]')!.textContent).toContain('could not be loaded');
    expect(element.querySelector('[data-section="timeline"]')).toBeNull();
    done();
  }));
});
