import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Subject, of } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Schedule, TimelineData } from '../core/models';
import { PLOTLY } from '../shared/plotly';
import { ScheduleService } from './schedule.service';
import { TimePlanningComponent, hourRange } from './time-planning.component';
import { timelineFigure } from './timeline-chart.component';

const timeline = (machine: string): TimelineData => {
  const best = { time: '2027-06-03T02:00', throughput: 20, errorRate: 1.7 };
  const second = { time: '2027-06-09T05:00', throughput: 22, errorRate: 2.25 };
  return { machine, month: '2027-06', points: [best, second], suggestions: [best, second] };
};

const SCHEDULE: Schedule = {
  scheduleId: 1, description: 'Belt check', machine: 'conveyorBelt', duration: 30, durationUnit: 'minutes', repeatEvery: 1,
  repeatUnit: 'weeks', startTime: '2027-03-05T00:00', exactTimeSpecified: false, applyToMonitoring: false, nextOccurrence: null,
};

describe('TimePlanningComponent', () => {
  let requests: { machine: string; reply: Subject<TimelineData> }[];
  let writes: string[];
  let changed: Subject<void>;
  let stored: Schedule[];
  let fixture: ComponentFixture<TimePlanningComponent>;
  let root: HTMLElement;

  beforeEach(async () => {
    requests = [];
    writes = [];
    changed = new Subject<void>();
    stored = [SCHEDULE];
    TestBed.configureTestingModule({
      imports: [TimePlanningComponent],
      providers: [
        provideNoopAnimations(),
        { provide: PLOTLY, useValue: () => new Promise(() => undefined) },
        { provide: LiveDataService, useValue: { schedulesChanged$: changed } },
        {
          provide: ScheduleService,
          useValue: {
            list: () => of(stored),
            timeline: (machine: string) => {
              const reply = new Subject<TimelineData>();
              requests.push({ machine, reply });
              return reply;
            },
            create: () => writes.push('create'),
            update: () => writes.push('update'),
            delete: () => writes.push('delete'),
          },
        },
      ],
    });
    fixture = TestBed.createComponent(TimePlanningComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    root = fixture.nativeElement;
  });

  const all = (id: string) => Array.from(root.querySelectorAll(`[data-testid="${id}"]`)) as HTMLElement[];
  const text = (e: HTMLElement) => e.textContent!.replace(/\s+/g, ' ').trim();

  function choose(machine: string, answer = true) {
    const select = root.querySelector('select')!;
    select.value = machine;
    select.dispatchEvent(new Event('change'));
    if (answer) {
      requests[requests.length - 1].reply.next(timeline(machine));
    }
    fixture.detectChanges();
  }

  it('shows chart and both suggested hours of the chosen machine', () => {
    expect(all('planning-suggestion').length).toBe(0);
    choose('highBay');
    expect(requests[0].machine).toBe('highBay');
    expect(all('timeline-chart').length).toBe(1);
    const parts = all('planning-suggestion').map((s) => Array.from(s.children).map((c) => text(c as HTMLElement)));
    expect(parts).toEqual([
      ['Best', '2027-06-03, 02:00–03:00', 'Throughput 20', 'Error rate 1.70 %', 'Apply as draft'],
      ['Second best', '2027-06-09, 05:00–06:00', 'Throughput 22', 'Error rate 2.25 %', 'Apply as draft'],
    ]);
  });

  it('records a draft once and writes nothing', () => {
    choose('highBay');
    all('suggestion-apply')[0].click();
    all('suggestion-apply')[0].click();
    fixture.detectChanges();
    expect(all('draft').map(text)).toEqual(['HighBay: 2027-06-03, 02:00–03:00 (draft, not saved)']);
    expect(writes).toEqual([]);
  });

  it('drops the answer of a machine that is no longer chosen', () => {
    choose('highBay', false);
    choose('sortingLine', false);
    requests[0].reply.next(timeline('highBay'));
    fixture.detectChanges();
    expect(all('planning-suggestion').length).toBe(0);
  });

  it('lists all schedules without any action and follows changes', () => {
    const cells = Array.from(root.querySelectorAll('[data-testid="planning-schedule"] td')) as HTMLElement[];
    expect(cells.map(text)).toEqual(['Belt check', 'ConveyorBelt', '2027-03-05 00:00', '30 minutes', '1 week', 'unconfirmed']);
    expect(root.querySelector('[data-testid="planning-schedules"] button')).toBeNull();
    stored = [];
    changed.next();
    fixture.detectChanges();
    expect(all('planning-schedule').length).toBe(0);
  });

  it('writes hour ranges, also across midnight, and keeps chart times zone-free', () => {
    expect(hourRange('2027-06-30T23:00')).toBe('2027-06-30, 23:00–00:00');
    const figure = timelineFigure(timeline('highBay'));
    expect(figure.data[0].x).toEqual(['2027-06-03 02:00', '2027-06-09 05:00']);
    expect(figure.data[1].y).toEqual([20, 22]);
  });
});
