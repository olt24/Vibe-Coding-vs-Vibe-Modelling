import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting, TestRequest } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { ComponentFixture, discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { LIVE_SOCKET_FACTORY } from '../core/live-data.service';
import { Occurrence, ScheduleView } from '../core/schedule.models';
import { FakeSocket, snapshot } from '../testing/fixtures';
import { textOf } from '../testing/setup';
import { monthGrid, monthOf, monthTitle } from './calendar';
import { SchedulingOverviewComponent } from './scheduling-overview.component';

function occ(id: number, machine: string, time: string, exact = false, description = `s${id}`): Occurrence {
  return { scheduleId: id, description, machine, startTime: time, exactTimeSpecified: exact };
}

describe('SchedulingOverviewComponent', () => {
  let fixture: ComponentFixture<SchedulingOverviewComponent>;
  let root: HTMLElement;
  let http: HttpTestingController;
  let socket: FakeSocket;

  const now = new Date();
  const grid = monthGrid(monthOf(now));
  const from = grid[0][0].date;
  const to = grid[grid.length - 1][6].date;
  const dayOf = (n: number) => grid.flat().find((d) => d.inMonth && d.day === n)!.date;

  function occurrenceRequests(): TestRequest[] {
    return http.match((r) => r.url === '/api/schedules/occurrences');
  }

  function sched(id: number, exact: boolean, next: string | null, patch: Partial<ScheduleView> = {}): ScheduleView {
    return {
      id, description: `s${id}`, machine: 'conveyorBelt', duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks',
      startTime: '2027-03-01T00:00', exactTimeSpecified: exact, applyToMonitoring: false, nextOccurrence: next, ...patch,
    };
  }

  function listRequests(): TestRequest[] {
    return http.match((r) => r.url === '/api/schedules' && r.method === 'GET');
  }

  /** Answers the pending list requests and returns how many there were. */
  function flushLists(list: ScheduleView[] = []): number {
    const pending = listRequests();
    pending.forEach((r) => r.flush(list));
    fixture.detectChanges();
    return pending.length;
  }

  function setup(first: Occurrence[] = [], schedules: ScheduleView[] = []): void {
    socket = new FakeSocket();
    TestBed.configureTestingModule({
      imports: [SchedulingOverviewComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideNoopAnimations(), { provide: LIVE_SOCKET_FACTORY, useValue: () => socket }],
    });
    fixture = TestBed.createComponent(SchedulingOverviewComponent);
    http = TestBed.inject(HttpTestingController);
    root = fixture.nativeElement;
    fixture.detectChanges();
    http.expectOne('/api/machines').flush(snapshot());
    http.expectOne('/api/stats').flush({ healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 });
    const requests = occurrenceRequests();
    expect(requests.length).toBe(1);
    expect(requests[0].request.params.get('from')).toBe(from);
    expect(requests[0].request.params.get('to')).toBe(to);
    requests[0].flush(first);
    flushLists(schedules);
  }

  const q = <T extends HTMLElement>(id: string) => root.querySelector(`[data-testid=${id}]`) as T;
  const all = (id: string) => Array.from(root.querySelectorAll(`[data-testid=${id}]`)) as HTMLElement[];
  const cell = (date: string) => root.querySelector(`[data-testid=cal-day][data-date="${date}"]`) as HTMLElement;

  function type(id: string, value: string): void {
    const el = q<HTMLInputElement>(id);
    el.value = value;
    el.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }
  function choose(id: string, value: string): void {
    const el = q<HTMLSelectElement>(id);
    el.value = value;
    el.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }
  function typeDate(text: string): void {
    const el = q<HTMLInputElement>('sch-date');
    el.value = text;
    el.dispatchEvent(new Event('input'));
    el.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }
  function fillValid(): void {
    type('sch-description', 'Belt check');
    choose('sch-machine', 'conveyorBelt');
    typeDate('03/01/2027');
    type('sch-duration', '30');
    type('sch-every', '1');
  }

  afterEach(() => {
    TestBed.inject(MatDialog).closeAll();
    listRequests().forEach((r) => r.flush([]));
    http.verify();
  });

  it('shows the month of today with Monday-first weekdays and every day of the grid', () => {
    setup();
    expect(textOf(q('cal-title'))).toBe(monthTitle(monthOf(now)));
    expect(Array.from(root.querySelectorAll('.weekday')).map(textOf)).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
    expect(all('cal-day').length).toBe(grid.flat().length);
    expect(root.querySelectorAll('.today').length).toBe(1);
  });

  it('labels occurrences with time, description and machine, colours them per machine and marks unconfirmed ones', () => {
    setup([
      occ(1, 'conveyorBelt', `${dayOf(10)}T00:00`, false, 'Belt check'),
      occ(2, 'highBay', `${dayOf(10)}T06:30`, true, 'Bay service'),
    ]);
    const chips = Array.from(cell(dayOf(10)).querySelectorAll('[data-testid=cal-occurrence]')) as HTMLElement[];
    expect(chips.length).toBe(2);
    expect(textOf(chips[0])).toBe('00:00 Belt check · ConveyorBelt #1');
    expect(textOf(chips[1])).toBe('06:30 Bay service · HighBay #1');
    expect(chips[0].dataset['unconfirmed']).toBe('true');
    expect(chips[1].dataset['unconfirmed']).toBe('false');
    expect(chips[0].querySelectorAll('[data-testid=cal-warning]').length).toBe(1);
    expect(chips[1].querySelectorAll('[data-testid=cal-warning]').length).toBe(0);
    expect(chips[0].style.borderLeftColor).not.toBe(chips[1].style.borderLeftColor);
    expect(chips[0].style.borderLeftColor).toBe('rgb(46, 125, 50)'); // conveyorBelt green
  });

  it('uses six different colours for the six machines', () => {
    const keys = ['sortingLine', 'vacuumGripper1', 'conveyorBelt', 'vacuumGripper2', 'multiProcessing', 'highBay'];
    setup(keys.map((k, i) => occ(i + 1, k, `${dayOf(i + 1)}T00:00`)));
    const colours = all('cal-occurrence').map((c) => c.style.borderLeftColor);
    expect(colours.length).toBe(6);
    expect(new Set(colours).size).toBe(6);
  });

  it('shows three occurrences of a busy day and the rest behind "+n more"', () => {
    const day = dayOf(12);
    setup(Array.from({ length: 24 }, (_, h) => occ(1, 'highBay', `${day}T${String(h).padStart(2, '0')}:00`, false, 'hourly')));
    expect(cell(day).querySelectorAll('[data-testid=cal-occurrence]').length).toBe(3);
    const more = cell(day).querySelector('[data-testid=cal-more]') as HTMLElement;
    expect(textOf(more)).toBe('+21 more');
    more.click();
    fixture.detectChanges();
    expect(cell(day).querySelectorAll('[data-testid=cal-occurrence]').length).toBe(24);
    expect(textOf(cell(day).querySelector('[data-testid=cal-more]'))).toBe('Show fewer');
    (cell(day).querySelector('[data-testid=cal-more]') as HTMLElement).click();
    fixture.detectChanges();
    expect(cell(day).querySelectorAll('[data-testid=cal-occurrence]').length).toBe(3);
  });

  it('shows no "+n more" for a day with three occurrences or fewer', () => {
    const day = dayOf(5);
    setup([occ(1, 'highBay', `${day}T01:00`), occ(1, 'highBay', `${day}T02:00`), occ(1, 'highBay', `${day}T03:00`)]);
    expect(cell(day).querySelectorAll('[data-testid=cal-more]').length).toBe(0);
  });

  it('moves to the next and previous month and back to today, fetching each visible range', () => {
    setup();
    const next = grid.length && monthGrid({ year: monthOf(now).year, month: monthOf(now).month + 1 });
    q('cal-next').click();
    fixture.detectChanges();
    const r = occurrenceRequests();
    expect(r.length).toBe(1);
    expect(r[0].request.params.get('from')).toBe((next as typeof grid)[0][0].date);
    r[0].flush([]);
    fixture.detectChanges();
    expect(textOf(q('cal-title'))).not.toBe(monthTitle(monthOf(now)));
    q('cal-today').click();
    fixture.detectChanges();
    occurrenceRequests().forEach((x) => x.flush([]));
    fixture.detectChanges();
    expect(textOf(q('cal-title'))).toBe(monthTitle(monthOf(now)));
    q('cal-prev').click();
    fixture.detectChanges();
    occurrenceRequests().forEach((x) => x.flush([]));
    fixture.detectChanges();
    expect(textOf(q('cal-title'))).not.toBe(monthTitle(monthOf(now)));
  });

  it('refuses invalid input with a message and sends nothing', () => {
    setup();
    q('sch-create').click();
    fixture.detectChanges();
    expect(textOf(q('sch-error'))).toContain('description');
    type('sch-description', 'x');
    q('sch-create').click();
    fixture.detectChanges();
    expect(textOf(q('sch-error'))).toContain('machine');
    choose('sch-machine', 'highBay');
    q('sch-create').click();
    fixture.detectChanges();
    expect(textOf(q('sch-error'))).toContain('start date');
    typeDate('03/01/2027');
    type('sch-duration', '0');
    q('sch-create').click();
    fixture.detectChanges();
    expect(textOf(q('sch-error'))).toContain('duration');
    type('sch-duration', '5');
    type('sch-every', '-1');
    q('sch-create').click();
    fixture.detectChanges();
    expect(textOf(q('sch-error'))).toContain('interval');
    http.expectNone({ method: 'POST', url: '/api/schedules' });
  });

  it('creates a schedule from the form, clears the form and fetches the calendar again', () => {
    setup();
    fillValid();
    choose('sch-duration-unit', 'hours');
    choose('sch-every-unit', 'months');
    q('sch-create').click();
    fixture.detectChanges();
    const req = http.expectOne({ method: 'POST', url: '/api/schedules' });
    expect(req.request.body).toEqual({
      description: 'Belt check', machine: 'conveyorBelt', startDate: '2027-03-01', duration: 30, durationUnit: 'hours', repeatEvery: 1, repeatUnit: 'months',
    });
    req.flush({ id: 1 });
    fixture.detectChanges();
    expect(q('sch-error')).toBeNull();
    expect(q<HTMLInputElement>('sch-description').value).toBe('');
    expect(q<HTMLSelectElement>('sch-machine').value).toBe('');
    expect(q<HTMLInputElement>('sch-date').value).toBe('');
    expect(q<HTMLInputElement>('sch-duration').value).toBe('');
    expect(q<HTMLInputElement>('sch-every').value).toBe('');
    expect(q<HTMLSelectElement>('sch-duration-unit').value).toBe('minutes');
    expect(q<HTMLSelectElement>('sch-every-unit').value).toBe('weeks');
    const again = occurrenceRequests();
    expect(again.length).toBe(1);
    again[0].flush([occ(1, 'conveyorBelt', `${dayOf(15)}T00:00`)]);
    expect(flushLists([sched(1, false, null)])).toBe(1); // the lists are fetched again too
    expect(cell(dayOf(15)).querySelectorAll('[data-testid=cal-occurrence]').length).toBe(1);
  });

  it('shows the server message when the creation is refused and keeps the form', () => {
    setup();
    fillValid();
    q('sch-create').click();
    http.expectOne({ method: 'POST', url: '/api/schedules' }).flush({ message: 'machine is wrong' }, { status: 400, statusText: 'Bad Request' });
    fixture.detectChanges();
    expect(textOf(q('sch-error'))).toBe('machine is wrong');
    expect(q<HTMLInputElement>('sch-description').value).toBe('Belt check');
  });

  it('fetches the calendar again after a schedules message', () => {
    setup();
    socket.send({ type: 'schedules', data: {} });
    const r = occurrenceRequests();
    expect(r.length).toBe(1);
    r[0].flush([occ(3, 'highBay', `${dayOf(20)}T00:00`)]);
    fixture.detectChanges();
    expect(all('cal-occurrence').length).toBe(1);
    expect(flushLists([sched(3, true, `${dayOf(20)}T00:00`)])).toBe(1);
    expect(all('confirmed-item').length).toBe(1);
  });

  it('offers the CSV export as a download of schedules.csv', () => {
    setup();
    const link = q<HTMLAnchorElement>('sch-export');
    expect(link.getAttribute('href')).toBe('/api/schedules/export');
    expect(link.getAttribute('download')).toBe('schedules.csv');
  });

  // ---- lists, details, edit ----

  it('lists up to three confirmed schedules by next occurrence and up to three unconfirmed ones in creation order', () => {
    setup([], [
      sched(1, true, '2027-03-05T08:00', { machine: 'highBay' }), sched(2, true, '2027-03-02T08:00', { machine: 'sortingLine', duration: 2, durationUnit: 'hours' }),
      sched(3, true, '2027-03-09T08:00'), sched(4, true, '2027-03-03T08:00'),
      sched(5, false, null), sched(6, false, null), sched(7, false, null), sched(8, false, null),
    ]);
    const confirmed = all('confirmed-item');
    expect(confirmed.map((c) => c.dataset['schedule'])).toEqual(['2', '4', '1']);
    expect(textOf(confirmed[0])).toContain('SortingLine #1');
    expect(textOf(confirmed[0])).toContain('2 hours');
    expect(textOf(confirmed[0].querySelector('[data-testid=confirmed-next]'))).toBe('2027-03-02 08:00');
    expect(textOf(confirmed[2])).toContain('HighBay #1');
    expect(textOf(confirmed[2])).toContain('30 minutes');
    expect(textOf(confirmed[2].querySelector('[data-testid=confirmed-next]'))).toBe('2027-03-05 08:00');
    const unconfirmed = all('unconfirmed-item');
    expect(unconfirmed.map((c) => c.dataset['schedule'])).toEqual(['5', '6', '7']);
    expect(all('unconfirmed-warning').length).toBe(3);
    expect(textOf(unconfirmed[0])).toContain('ConveyorBelt #1');
    expect(textOf(unconfirmed[0])).toContain('30 minutes');
    expect(unconfirmed[0].querySelector('[data-testid=unconfirmed-edit]')).toBeTruthy();
  });

  it('says so when a list is empty', () => {
    setup();
    expect(textOf(q('confirmed-empty'))).toContain('No confirmed');
    expect(textOf(q('unconfirmed-empty'))).toContain('No unconfirmed');
  });

  it('fetches the lists again every 60 seconds', fakeAsync(() => {
    setup([], []);
    expect(listRequests().length).toBe(0);
    tick(60_000);
    const again = listRequests();
    expect(again.length).toBe(1);
    again[0].flush([sched(1, false, null)]);
    fixture.detectChanges();
    expect(all('unconfirmed-item').length).toBe(1);
    tick(60_000);
    expect(listRequests().length).toBe(1);
    discardPeriodicTasks();
  }));

  it('opens the edit dialog from the unconfirmed list', () => {
    setup([], [sched(5, false, null)]);
    q('unconfirmed-edit').click();
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
    expect(TestBed.inject(MatDialog).openDialogs.length).toBe(1);
    expect(document.querySelector('[data-testid=schedule-edit]')).toBeTruthy();
    expect((document.querySelector('[data-testid=se-description]') as HTMLInputElement).value).toBe('s5');
  });

  function setupOccurrence(): void {
    setup([occ(5, 'conveyorBelt', `${dayOf(10)}T00:00`, false, 's5')], [sched(5, false, null, { description: 'Belt check' })]);
  }

  it('opens the details of a selected occurrence by click', () => {
    setupOccurrence();
    all('cal-occurrence')[0].click();
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
    expect(TestBed.inject(MatDialog).openDialogs.length).toBe(1);
    expect(textOf(document.querySelector('[data-testid=sd-description]'))).toBe('Belt check');
  });

  it('opens the details of a selected occurrence by Enter', () => {
    setupOccurrence();
    all('cal-occurrence')[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
    expect(TestBed.inject(MatDialog).openDialogs.length).toBe(1);
  });

  it('refetches the lists after a schedule was edited or deleted by this client', () => {
    setup([], [sched(5, false, null)]);
    q('unconfirmed-edit').click();
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
    (document.querySelector('[data-testid=se-time]') as HTMLInputElement).value = '06:30';
    (document.querySelector('[data-testid=se-time]') as HTMLInputElement).dispatchEvent(new Event('input'));
    (document.querySelector('[data-testid=se-save]') as HTMLElement).click();
    http.expectOne({ method: 'PUT', url: '/api/schedules/5' }).flush(sched(5, true, '2027-03-08T06:30'));
    occurrenceRequests().forEach((r) => r.flush([]));
    expect(flushLists([sched(5, true, '2027-03-08T06:30', { startTime: '2027-03-01T06:30' })])).toBe(1);
    expect(all('unconfirmed-item').length).toBe(0);
    expect(all('confirmed-item').map((c) => c.dataset['schedule'])).toEqual(['5']);
  });
});
