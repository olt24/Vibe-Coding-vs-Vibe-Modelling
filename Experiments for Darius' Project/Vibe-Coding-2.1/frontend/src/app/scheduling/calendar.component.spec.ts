import { HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { Occurrence, OccurrenceRange } from '../core/models';
import { FakeSocket } from '../core/testing';
import { CalendarComponent } from './calendar.component';
import { ScheduleDialogs } from './schedule-dialogs.service';
import { SCHEDULE_MACHINES } from './schedule-machines';

describe('CalendarComponent', () => {
  let socket: FakeSocket;
  let fixture: ComponentFixture<CalendarComponent>;
  let element: HTMLElement;
  let http: HttpTestingController;

  const occurrence = (changes: Partial<Occurrence> = {}): Occurrence => ({
    scheduleId: 1,
    description: 'Belt check',
    machine: 'conveyorBelt',
    start: '2026-03-04T00:00',
    exactTimeSpecified: false,
    ...changes
  });

  const range = (occurrences: Occurrence[] = []): OccurrenceRange => ({
    today: '2026-03-10',
    from: 'x',
    to: 'x',
    occurrences
  });

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({ providers: [...socket.providers(), provideNoopAnimations()] });
    fixture = TestBed.createComponent(CalendarComponent);
    element = fixture.nativeElement;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  /** Answers the request for the shown grid. */
  function answer(occurrences: Occurrence[] = []): string {
    const request = http.expectOne(each => each.url === '/api/schedules/occurrences');
    request.flush(range(occurrences));
    fixture.detectChanges();
    return request.request.params.toString();
  }

  /** Learns today, then loads its month. */
  function open(occurrences: Occurrence[] = []): void {
    expect(answer()).toBe('');
    expect(answer(occurrences)).toBe('from=2026-02-23&to=2026-04-05');
  }

  const title = () => element.querySelector('[data-field="month"]')!.textContent;
  const day = (date: string) => element.querySelector<HTMLElement>(`[data-day="${date}"]`)!;
  const entries = (date: string) => Array.from(day(date).querySelectorAll<HTMLElement>('.occurrence'));

  function press(action: string): void {
    element.querySelector<HTMLButtonElement>(`[data-action="${action}"]`)!.click();
    fixture.detectChanges();
  }

  it('opens on the month of the backend today, in weeks from Monday', () => {
    open();

    expect(title()).toBe('March 2026');
    expect(element.querySelector('.weekday')!.textContent!.trim()).toBe('Mon');
    expect(element.querySelectorAll('.day').length).toBe(42);
    expect(day('2026-03-10').classList).toContain('today');
    expect(day('2026-02-23').classList).toContain('outside');
  });

  it('moves between months and back to today', () => {
    open();

    press('next');
    expect(title()).toBe('April 2026');
    expect(answer()).toBe('from=2026-03-30&to=2026-05-03');
    press('previous');
    answer();
    press('previous');
    expect(title()).toBe('February 2026');
    answer();
    press('today');
    expect(title()).toBe('March 2026');
    answer();
  });

  it('labels occurrences with description and machine and marks unconfirmed ones', () => {
    open([occurrence(), occurrence({ scheduleId: 2, machine: 'highBay', start: '2026-03-05T23:30', exactTimeSpecified: true })]);

    const unconfirmed = entries('2026-03-04')[0];
    expect(unconfirmed.textContent).toContain('00:00 Belt check');
    expect(unconfirmed.textContent).toContain('ConveyorBelt #1');
    expect(unconfirmed.querySelector('[aria-label="Time not confirmed"]')).not.toBeNull();
    expect(entries('2026-03-05')[0].querySelector('.warning')).toBeNull();
    expect(entries('2026-03-05')[0].style.background).not.toBe(unconfirmed.style.background);
  });

  it('opens the details of a selected occurrence', () => {
    const opened = spyOn(TestBed.inject(ScheduleDialogs), 'openDetails');
    open([occurrence({ scheduleId: 7 })]);

    entries('2026-03-04')[0].click();

    expect(opened).toHaveBeenCalledOnceWith(7, '2026-03-04T00:00');
  });

  it('has a colour of its own for each of the six machines', () => {
    expect(new Set(SCHEDULE_MACHINES.map(machine => machine.colour)).size).toBe(6);
  });

  it('shows three occurrences of a crowded day and all on demand', () => {
    open(Array.from({ length: 24 }, (_, hour) => occurrence({ start: `2026-03-04T${String(hour).padStart(2, '0')}:00` })));

    expect(entries('2026-03-04').length).toBe(3);
    const more = day('2026-03-04').querySelector<HTMLButtonElement>('.more')!;
    expect(more.textContent!.trim()).toBe('21 more');
    more.click();
    fixture.detectChanges();
    expect(entries('2026-03-04').length).toBe(24);
    more.click();
    fixture.detectChanges();
    expect(entries('2026-03-04').length).toBe(3);
  });

  it('loads again when the schedules change and after a reconnect', () => {
    open();

    // The first connect loads, as every reconnect does.
    socket.openAndLoad([]);
    answer([occurrence()]);
    expect(entries('2026-03-04').length).toBe(1);

    socket.push({ type: 'schedules', data: null });
    answer([occurrence(), occurrence({ scheduleId: 2 })]);
    expect(entries('2026-03-04').length).toBe(2);
  });
});
