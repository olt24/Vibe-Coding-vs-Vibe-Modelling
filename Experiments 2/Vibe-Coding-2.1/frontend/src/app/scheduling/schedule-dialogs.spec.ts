import { HttpTestingController } from '@angular/common/http/testing';
import { Component, Input, Type } from '@angular/core';
import { ComponentFixture, TestBed, discardPeriodicTasks, fakeAsync, tick } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { ListedSchedule } from '../core/models';
import { FakeSocket } from '../core/testing';
import { PlotComponent } from '../shared/plot.component';
import { ScheduleDetailsDialogComponent } from './schedule-details-dialog.component';
import { ScheduleDialogs } from './schedule-dialogs.service';
import { ScheduleEditDialogComponent } from './schedule-edit-dialog.component';
import { ScheduleListsComponent } from './schedule-lists.component';
import { SlotSuggestionsComponent } from './slot-suggestions.component';
import { listed } from './testing';

/** Stands for the chart: a real one starts timers of its own, which these tests have nothing to do with. */
@Component({ selector: 'app-plot', standalone: true, template: '' })
class NoPlotComponent {
  @Input() data: unknown;
  @Input() layout: unknown;
}

describe('schedule lists and dialogs', () => {
  let socket: FakeSocket;
  let http: HttpTestingController;
  let fixture: ComponentFixture<unknown>;
  let element: HTMLElement;
  let reference: jasmine.SpyObj<MatDialogRef<unknown>>;

  beforeEach(() => {
    socket = new FakeSocket();
    reference = jasmine.createSpyObj<MatDialogRef<unknown>>('reference', ['close']);
    TestBed.configureTestingModule({
      providers: [
        ...socket.providers(),
        provideNoopAnimations(),
        { provide: MatDialogRef, useValue: reference },
        { provide: MAT_DIALOG_DATA, useValue: { scheduleId: 1, occurrence: '2026-03-18T00:00' } }
      ]
    });
    TestBed.overrideComponent(SlotSuggestionsComponent, {
      remove: { imports: [PlotComponent] },
      add: { imports: [NoPlotComponent] }
    });
    http = TestBed.inject(HttpTestingController);
  });

  /** Creates a component and answers its first load; to be called within fakeAsync. */
  function show<T>(component: Type<T>, schedules: ListedSchedule[]): void {
    fixture = TestBed.createComponent(component);
    element = fixture.nativeElement;
    fixture.detectChanges();
    tick(0);
    load(schedules);
  }

  function load(schedules: ListedSchedule[]): void {
    http.expectOne(request => request.url === '/api/schedules' && request.method === 'GET').flush(schedules);
    settle();
  }

  function announce(schedules: ListedSchedule[]): void {
    socket.push({ type: 'schedules', data: null });
    load(schedules);
  }

  function settle(): void {
    fixture.detectChanges();
    tick(0);
    fixture.detectChanges();
  }

  /** The first push is only applied once the live data has loaded. */
  function connect(schedules: ListedSchedule[]): void {
    socket.openAndLoad([]);
    load(schedules);
  }

  function done(): void {
    fixture.destroy();
    discardPeriodicTasks();
  }

  const field = (name: string, within = '') =>
    element.querySelector(`${within} [data-field="${name}"]`)?.textContent?.replace(/\s+/g, ' ').trim();
  const action = (name: string) => element.querySelector<HTMLButtonElement>(`[data-action="${name}"]`)!;
  const message = () => element.querySelector('[role="alert"]')?.textContent?.trim();
  const input = (name: string) => element.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;

  function click(target: HTMLElement): void {
    target.click();
    settle();
  }

  function enter(name: string, value: string): void {
    input(name).value = value;
    input(name).dispatchEvent(new Event('input'));
    settle();
  }

  const save = () => click(element.querySelector<HTMLButtonElement>('button[type="submit"]')!);

  it('lists what is due next and what is unconfirmed, with an action to edit', fakeAsync(() => {
    const open = spyOn(TestBed.inject(ScheduleDialogs), 'openEdit');
    show(ScheduleListsComponent, [
      listed({ id: 1 }),
      listed({
        id: 2,
        exactTimeSpecified: true,
        machine: 'highBay',
        duration: 1,
        durationUnit: 'hours',
        nextOccurrence: '2026-03-11T23:30'
      })
    ]);

    expect(field('machine', '[data-list="confirmed"]')).toBe('HighBay #1');
    expect(field('duration', '[data-list="confirmed"]')).toBe('1 hour');
    expect(field('next', '[data-list="confirmed"]')).toBe('2026-03-11 23:30');
    expect(field('machine', '[data-list="unconfirmed"]')).toBe('ConveyorBelt #1');
    expect(field('duration', '[data-list="unconfirmed"]')).toBe('30 minutes');
    expect(element.querySelector('[data-list="unconfirmed"] [aria-label="Time not confirmed"]')).not.toBeNull();
    click(element.querySelector<HTMLButtonElement>('[data-list="unconfirmed"] button')!);
    expect(open).toHaveBeenCalledOnceWith(1);

    connect([]);
    expect(element.textContent).toContain('No confirmed schedules');
    expect(element.textContent).toContain('No unconfirmed schedules');
    done();
  }));

  it('shows the details of a schedule with a hint while it is unconfirmed', fakeAsync(() => {
    show(ScheduleDetailsDialogComponent, [listed()]);

    expect(element.querySelector('h2')!.textContent).toContain('Belt check');
    expect(field('machine')).toBe('ConveyorBelt #1');
    expect(field('occurrence')).toBe('2026-03-18 00:00');
    expect(field('start')).toBe('2026-03-04 00:00');
    expect(field('duration')).toBe('30 minutes');
    expect(field('interval')).toBe('every 1 week');
    expect(field('applied')).toBe('no');
    expect(field('hint')).toContain('not confirmed');

    connect([listed({ exactTimeSpecified: true, applyToMonitoring: true })]);
    expect(field('hint')).toBeUndefined();
    expect(field('applied')).toBe('yes');
    announce([]);
    expect(field('gone')).toContain('no longer exists');
    done();
  }));

  it('deletes only after asking once more, and shows a refusal', fakeAsync(() => {
    show(ScheduleDetailsDialogComponent, [listed()]);

    click(action('delete'));
    http.expectNone(request => request.method === 'DELETE');
    click(action('keep'));
    click(action('delete'));
    click(action('confirm'));
    http.expectOne('/api/schedules/1').flush(
      { message: 'There is no schedule 1' },
      { status: 404, statusText: 'Not Found' }
    );
    settle();
    expect(message()).toBe('There is no schedule 1');
    expect(reference.close).not.toHaveBeenCalled();

    click(action('delete'));
    click(action('confirm'));
    const request = http.expectOne('/api/schedules/1');
    expect(request.request.method).toBe('DELETE');
    request.flush(null);
    expect(reference.close).toHaveBeenCalledTimes(1);
    done();
  }));

  it('saves every value of the edited schedule and closes', fakeAsync(() => {
    show(ScheduleEditDialogComponent, [listed()]);
    expect(input('description').value).toBe('Belt check');
    expect(input('startDate').value).toBe('2026-03-04');
    expect(input('startTime').value).toBe('00:00');

    enter('startTime', '23:30');
    // A change from elsewhere does not overwrite what the user has entered.
    connect([listed({ description: 'renamed' })]);
    click(element.querySelector<HTMLInputElement>('mat-checkbox input')!);
    save();

    const request = http.expectOne('/api/schedules/1');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      description: 'Belt check',
      machine: 'conveyorBelt',
      startTime: '2026-03-04T23:30',
      duration: 30,
      durationUnit: 'minutes',
      repeatEvery: 1,
      repeatUnit: 'weeks',
      applyToMonitoring: true,
      timePicked: false
    });
    request.flush({});
    expect(reference.close).toHaveBeenCalledTimes(1);
    done();
  }));

  it('sets only the time of day of a picked slot and saves it as picked', fakeAsync(() => {
    show(ScheduleEditDialogComponent, [listed({ startTime: '2026-03-04T00:00' })]);
    const asked = http.match(request => request.url === '/api/schedules/suggestions');
    asked[asked.length - 1].flush({
      durationMinutes: 30,
      windowStart: '08:00',
      windowEnd: '16:00',
      profile: [],
      slots: [{ start: '23:45', end: '00:15', depletion: 2 }]
    });
    settle();

    click(element.querySelector<HTMLButtonElement>('[data-field="slot"] button')!);
    expect(input('startTime').value).toBe('23:45');
    expect(input('startDate').value).toBe('2026-03-04');
    // Typing another time afterwards keeps the save a picked one (I-19).
    enter('startTime', '00:00');
    save();

    const request = http.expectOne('/api/schedules/1');
    expect(request.request.body.startTime).toBe('2026-03-04T00:00');
    expect(request.request.body.timePicked).toBeTrue();
    request.flush({});
    done();
  }));

  it('checks the edited values and shows why the backend refused', fakeAsync(() => {
    show(ScheduleEditDialogComponent, [listed()]);

    enter('duration', '');
    save();
    expect(message()).toContain('duration');
    enter('duration', '5');
    enter('startTime', '');
    save();
    expect(message()).toContain('time');
    http.expectNone(request => request.method === 'PUT');

    enter('startTime', '10:00');
    save();
    http.expectOne('/api/schedules/1').flush({ message: 'refused' }, { status: 400, statusText: 'Bad Request' });
    settle();
    expect(message()).toBe('refused');
    connect([]);
    expect(field('gone')).toContain('no longer exists');
    done();
  }));
});
