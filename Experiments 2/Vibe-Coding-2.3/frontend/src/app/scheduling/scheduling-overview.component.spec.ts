import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideIsoDateAdapter } from '../shared/iso-date-adapter';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Subject, of, throwError } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { ScheduleRequest } from '../core/models';
import { ScheduleService } from './schedule.service';
import { SchedulingOverviewComponent } from './scheduling-overview.component';

describe('SchedulingOverviewComponent', () => {
  let created: ScheduleRequest[];
  let loads: number;
  let createAnswer: () => any;
  let fixture: ComponentFixture<SchedulingOverviewComponent>;
  let root: HTMLElement;

  beforeEach(async () => {
    created = [];
    loads = 0;
    const changed = new Subject<void>();
    createAnswer = () => {
      changed.next(); // as the real service does after a successful change
      return of({});
    };
    TestBed.configureTestingModule({
      imports: [SchedulingOverviewComponent],
      providers: [
        provideNoopAnimations(),
        provideIsoDateAdapter(),
        { provide: LiveDataService, useValue: { schedulesChanged$: new Subject<void>() } },
        {
          provide: ScheduleService,
          useValue: {
            changed$: changed,
            list: () => of([]),
            occurrences: () => {
              loads++;
              return new Subject();
            },
            create: (r: ScheduleRequest) => {
              created.push(r);
              return createAnswer();
            },
          },
        },
      ],
    });
    fixture = TestBed.createComponent(SchedulingOverviewComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    root = fixture.nativeElement;
  });

  const q = (id: string) => root.querySelector(`[data-testid="${id}"]`) as HTMLInputElement;

  async function set(id: string, value: string, event = 'input') {
    q(id).value = value;
    q(id).dispatchEvent(new Event(event));
    fixture.detectChanges();
    await fixture.whenStable();
  }

  async function submit() {
    q('schedule-create').click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  async function fill() {
    await set('schedule-description', 'Belt check');
    await set('schedule-machine', 'conveyorBelt', 'change');
    await set('schedule-date', '2027-03-05');
    await set('schedule-duration', '30');
    await set('schedule-repeat', '1');
  }

  it('has no apply option and offers the export', () => {
    expect(root.querySelectorAll('input[type="checkbox"]').length).toBe(0);
    expect(q('schedule-export').getAttribute('href')).toBe('/api/schedules/export');
    expect(root.querySelectorAll('[data-testid="schedule-machine"] option').length).toBe(7);
  });

  it('refuses incomplete input without a request', async () => {
    await submit();
    expect(q('schedule-message').textContent).toContain('description');
    await fill();
    await set('schedule-duration', '0');
    await submit();
    expect(q('schedule-message').textContent).toContain('duration');
    expect(created.length).toBe(0);
  });

  it('creates the schedule, clears the form and the calendar loads again', async () => {
    await fill();
    const before = loads;
    await submit();
    expect(created).toEqual([
      { description: 'Belt check', machine: 'conveyorBelt', startDate: '2027-03-05', duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks' },
    ]);
    expect(q('schedule-description').value).toBe('');
    expect(q('schedule-date').value).toBe('');
    expect(q('schedule-duration').value).toBe('');
    expect(root.querySelector('[data-testid="schedule-message"]')).toBeNull();
    expect(loads).toBe(before + 1);
  });

  it('refuses a date typed in another form instead of guessing it', async () => {
    await fill();
    for (const text of ['05.03.2027', '3/5/2027', '2027-02-30']) {
      await set('schedule-date', text);
      await submit();
      expect(q('schedule-message').textContent).withContext(text).toContain('yyyy-MM-dd');
    }
    expect(created.length).toBe(0);
  });

  it('keeps the input and shows the message when the backend refuses', async () => {
    createAnswer = () => throwError(() => ({ error: { message: 'startDate must be a date' } }));
    await fill();
    await submit();
    expect(q('schedule-message').textContent).toContain('startDate must be a date');
    expect(q('schedule-description').value).toBe('Belt check');
  });
});
