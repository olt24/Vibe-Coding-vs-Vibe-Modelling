import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideIsoDateAdapter } from '../shared/iso-date-adapter';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Subject, of, throwError } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Schedule, ScheduleUpdate } from '../core/models';
import { ScheduleDetailsDialogComponent, ScheduleEditDialogComponent } from './schedule-dialogs.component';
import { ScheduleService } from './schedule.service';
import { PLOTLY } from '../shared/plotly';

const STORED: Schedule = {
  scheduleId: 4, description: 'Belt check', machine: 'conveyorBelt', duration: 30, durationUnit: 'minutes', repeatEvery: 1,
  repeatUnit: 'weeks', startTime: '2027-03-05T00:00', exactTimeSpecified: false, applyToMonitoring: false,
  nextOccurrence: '2027-03-05T00:00',
};

describe('schedule dialogs', () => {
  let stored: Schedule[];
  let updates: [number, ScheduleUpdate][];
  let deleted: number[];
  let closed: number;
  let updateAnswer: () => any;
  let root: HTMLElement;
  let fixture: ComponentFixture<unknown>;

  async function create(component: any, changes: Partial<Schedule> = {}) {
    stored = [{ ...STORED, ...changes }];
    updates = [];
    deleted = [];
    closed = 0;
    updateAnswer = () => of({});
    TestBed.configureTestingModule({
      imports: [component],
      providers: [
        provideNoopAnimations(),
        provideIsoDateAdapter(),
        { provide: PLOTLY, useValue: () => new Promise(() => undefined) },
        { provide: MAT_DIALOG_DATA, useValue: { scheduleId: 4, occurrence: '2027-03-12T00:00' } },
        { provide: MatDialogRef, useValue: { close: () => closed++ } },
        { provide: LiveDataService, useValue: { schedulesChanged$: new Subject<void>() } },
        {
          provide: ScheduleService,
          useValue: {
            changed$: new Subject<void>(),
            list: () => of(stored),
            suggestions: () =>
              of({ windowStart: '08:00', windowEnd: '16:00', durationMinutes: 30, profile: [], slots: [{ start: '00:00', end: '00:30', depletionPercent: 1 }] }),
            update: (id: number, u: ScheduleUpdate) => {
              updates.push([id, u]);
              return updateAnswer();
            },
            delete: (id: number) => {
              deleted.push(id);
              return of(null);
            },
          },
        },
      ],
    });
    fixture = TestBed.createComponent(component);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    root = fixture.nativeElement;
  }

  const q = (id: string) => root.querySelector(`[data-testid="${id}"]`) as HTMLInputElement;
  const text = (id: string) => q(id).textContent!.trim();

  async function click(id: string) {
    q(id).click();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  async function type(id: string, value: string) {
    q(id).value = value;
    q(id).dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('shows the details of an unconfirmed schedule with the hint', async () => {
    await create(ScheduleDetailsDialogComponent);
    expect(text('schedule-details-title')).toBe('Belt check');
    expect(text('schedule-machine')).toBe('ConveyorBelt');
    expect(text('schedule-start')).toBe('2027-03-05 00:00');
    expect(text('schedule-occurrence')).toBe('2027-03-12 00:00');
    expect(text('schedule-duration')).toBe('30 minutes');
    expect(text('schedule-interval')).toBe('1 week');
    expect(text('schedule-apply')).toBe('no');
    expect(q('schedule-hint')).not.toBeNull();
  });

  it('has no hint once confirmed', async () => {
    await create(ScheduleDetailsDialogComponent, { exactTimeSpecified: true, applyToMonitoring: true });
    expect(q('schedule-hint')).toBeNull();
    expect(text('schedule-apply')).toBe('yes');
  });

  it('deletes only after the second press', async () => {
    await create(ScheduleDetailsDialogComponent);
    await click('schedule-delete');
    expect(deleted).toEqual([]);
    await click('schedule-delete-confirm');
    expect(deleted).toEqual([4]);
    expect(closed).toBe(1);
  });

  it('opens the editor from the details', async () => {
    await create(ScheduleDetailsDialogComponent);
    const open = spyOn(fixture.debugElement.injector.get(MatDialog), 'open');
    await click('schedule-edit');
    expect(closed).toBe(1);
    expect(open).toHaveBeenCalledTimes(1);
    expect(open.calls.mostRecent().args[0]).toBe(ScheduleEditDialogComponent);
    expect((open.calls.mostRecent().args[1] as any).data).toEqual({ scheduleId: 4 });
  });

  it('prefills the editor and saves the changed time', async () => {
    await create(ScheduleEditDialogComponent);
    expect(q('edit-description').value).toBe('Belt check');
    expect(q('edit-time').value).toBe('00:00');
    expect(q('edit-date').value).toBe('2027-03-05');
    expect(q('edit-apply').checked).toBeFalse();
    await type('edit-time', '10:30');
    await click('edit-apply');
    await click('edit-save');
    expect(updates.length).toBe(1);
    expect(updates[0][0]).toBe(4);
    expect(updates[0][1].startTime).toBe('2027-03-05T10:30');
    expect(updates[0][1].applyToMonitoring).toBeTrue();
    expect(updates[0][1].timePicked).toBeFalse();
    expect(closed).toBe(1);
  });

  it('picking a suggested slot sets only the time and counts as picked, even if unchanged', async () => {
    await create(ScheduleEditDialogComponent);
    await click('slot-suggestion');
    expect(q('edit-time').value).toBe('00:00');
    await click('edit-save');
    expect(updates[0][1].startTime).toBe('2027-03-05T00:00');
    expect(updates[0][1].timePicked).toBeTrue();
  });

  it('saves nothing when the time is empty and keeps open on a refusal', async () => {
    await create(ScheduleEditDialogComponent);
    await type('edit-time', '');
    await click('edit-save');
    expect(text('edit-message')).toContain('time');
    expect(updates.length).toBe(0);
    await type('edit-time', '08:00');
    updateAnswer = () => throwError(() => ({ error: { message: 'Schedule 4 does not exist' } }));
    await click('edit-save');
    expect(text('edit-message')).toBe('Schedule 4 does not exist');
    expect(closed).toBe(0);
  });
});
