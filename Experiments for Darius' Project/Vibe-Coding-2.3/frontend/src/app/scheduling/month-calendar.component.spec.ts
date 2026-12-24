import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Subject } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { CalendarData, Occurrence } from '../core/models';
import { MonthCalendarComponent } from './month-calendar.component';
import { ScheduleService } from './schedule.service';

function occurrence(id: number, start: string, confirmed = false, machine = 'conveyorBelt'): Occurrence {
  return { scheduleId: id, description: 'Task ' + id, machine, start, exactTimeSpecified: confirmed };
}

describe('MonthCalendarComponent', () => {
  let requests: { from: string; to: string; answer: Subject<CalendarData> }[];
  let changes: Subject<void>;
  let fixture: ComponentFixture<MonthCalendarComponent>;
  let root: HTMLElement;

  beforeEach(() => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date(2027, 2, 15));
    requests = [];
    changes = new Subject<void>();
    TestBed.configureTestingModule({
      imports: [MonthCalendarComponent],
      providers: [
        provideNoopAnimations(),
        { provide: LiveDataService, useValue: { schedulesChanged$: changes } },
        {
          provide: ScheduleService,
          useValue: {
            changed$: new Subject<void>(),
            occurrences: (from: string, to: string) => {
              const answer = new Subject<CalendarData>();
              requests.push({ from, to, answer });
              return answer;
            },
          },
        },
      ],
    });
    fixture = TestBed.createComponent(MonthCalendarComponent);
    fixture.detectChanges();
    root = fixture.nativeElement;
  });

  afterEach(() => jasmine.clock().uninstall());

  const answer = (data: CalendarData) => {
    requests[requests.length - 1].answer.next(data);
    fixture.detectChanges();
  };
  const click = (id: string) => {
    (root.querySelector(`[data-testid="${id}"]`) as HTMLElement).click();
    fixture.detectChanges();
  };
  const title = () => root.querySelector('[data-testid="calendar-title"]')!.textContent!.trim();
  const onDay = (day: string) => Array.from(root.querySelectorAll(`[data-date="${day}"] [data-testid="occurrence"]`)) as HTMLElement[];

  it('asks for the shown weeks and puts each occurrence on its day', () => {
    expect(title()).toBe('March 2027');
    expect(requests[0].from).toBe('2027-03-01');
    expect(requests[0].to).toBe('2027-04-04');
    answer({ today: '2027-03-15', occurrences: [occurrence(1, '2027-03-10T00:00'), occurrence(2, '2027-03-10T13:30', true, 'highBay')] });
    const [unconfirmed, confirmed] = onDay('2027-03-10');
    expect(unconfirmed.textContent!.trim()).toBe('00:00 Task 1 - ConveyorBelt');
    expect(unconfirmed.querySelector('[data-testid="warning-mark"]')).not.toBeNull();
    expect(confirmed.textContent!.trim()).toBe('13:30 Task 2 - HighBay');
    expect(confirmed.querySelector('[data-testid="warning-mark"]')).toBeNull();
    expect(unconfirmed.style.backgroundColor).not.toBe(confirmed.style.backgroundColor);
  });

  it('emits the selected occurrence', () => {
    answer({ today: '2027-03-15', occurrences: [occurrence(7, '2027-03-10T00:00')] });
    const selected: Occurrence[] = [];
    fixture.componentInstance.selected.subscribe((o) => selected.push(o));
    onDay('2027-03-10')[0].click();
    expect(selected.map((o) => o.scheduleId)).toEqual([7]);
  });

  it('keeps every occurrence of a busy day inside a bounded, scrolling cell', () => {
    const many = Array.from({ length: 24 }, (_, h) => occurrence(1, `2027-03-10T${String(h).padStart(2, '0')}:00`));
    answer({ today: '2027-03-15', occurrences: many });
    document.body.appendChild(root);
    const cell = root.querySelector('[data-date="2027-03-10"]') as HTMLElement;
    expect(onDay('2027-03-10').length).toBe(24);
    expect(getComputedStyle(cell).overflowY).toBe('auto');
    expect(cell.scrollHeight).toBeGreaterThan(cell.clientHeight);
    root.remove();
  });

  it('moves to the previous and next month and back to today', () => {
    click('calendar-next');
    expect(title()).toBe('April 2027');
    click('calendar-previous');
    click('calendar-previous');
    expect(title()).toBe('February 2027');
    click('calendar-today');
    expect(title()).toBe('March 2027');
  });

  it("follows the backend's today until the user has navigated", () => {
    answer({ today: '2027-05-02', occurrences: [] });
    expect(title()).toBe('May 2027');
    click('calendar-next');
    answer({ today: '2027-05-02', occurrences: [] });
    expect(title()).toBe('June 2027');
  });

  it('loads again when schedules change and ignores an overtaken answer', () => {
    answer({ today: '2027-03-15', occurrences: [] });
    changes.next();
    expect(requests.length).toBe(2);
    click('calendar-next');
    requests[1].answer.next({ today: '2027-03-15', occurrences: [occurrence(1, '2027-04-01T00:00')] });
    fixture.detectChanges();
    expect(onDay('2027-04-01').length).toBe(0);
    answer({ today: '2027-03-15', occurrences: [occurrence(2, '2027-04-01T00:00')] });
    expect(onDay('2027-04-01').length).toBe(1);
  });
});
