import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { fakeAsync, flush, TestBed, tick as advance } from '@angular/core/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { LIVE_SOCKET_FACTORY } from '../core/live-data.service';
import { ScheduleView, SuggestionsView } from '../core/schedule.models';
import { PLOTLY_LOADER } from '../shared/plotly';
import { FakeSocket } from '../testing/fixtures';
import { textOf } from '../testing/setup';
import { ScheduleDetailsDialogComponent } from './schedule-details-dialog.component';
import { ScheduleEditDialogComponent } from './schedule-edit-dialog.component';

function sched(patch: Partial<ScheduleView> = {}): ScheduleView {
  return {
    id: 5, description: 'Belt check', machine: 'conveyorBelt', duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks',
    startTime: '2027-03-01T00:00', exactTimeSpecified: false, applyToMonitoring: false, nextOccurrence: '2027-03-01T00:00', ...patch,
  };
}

function suggestionsFor(minutes: number): SuggestionsView {
  const table: Record<number, [string, string, number, string, string, number]> = {
    120: ['23:00', '01:00', 6.25, '00:15', '02:15', 15.52],
    60: ['23:30', '00:30', 3.13, '00:30', '01:30', 12.4],
  };
  const [bs, be, bd, as, ae, ad] = table[minutes] ?? table[60];
  return {
    durationMinutes: minutes, windowStart: '08:00', windowEnd: '16:00', profile: Array.from({ length: 1440 }, (_, i) => i / 14.4),
    best: { start: bs, end: be, depletionPercent: bd, distance: 450 }, alternative: { start: as, end: ae, depletionPercent: ad, distance: 390 },
  };
}

describe('schedule dialogs', () => {
  let http: HttpTestingController;
  let dialog: MatDialog;
  let plotted: { data: unknown[]; layout: Record<string, unknown> }[];

  beforeEach(() => {
    plotted = [];
    TestBed.configureTestingModule({
      imports: [MatDialogModule],
      providers: [
        provideHttpClient(), provideHttpClientTesting(), provideNoopAnimations(), { provide: LIVE_SOCKET_FACTORY, useValue: () => new FakeSocket() },
        {
          provide: PLOTLY_LOADER,
          useValue: () => Promise.resolve({
            react: (_root: unknown, data: unknown[], layout: Record<string, unknown>) => { plotted.push({ data, layout }); return Promise.resolve(); },
            newPlot: () => Promise.resolve(), purge: () => undefined,
          }),
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    dialog = TestBed.inject(MatDialog);
  });

  afterEach(() => {
    dialog.closeAll();
    http.match((r) => r.url === '/api/schedules/suggestions').forEach((r) => (r.cancelled ? undefined : r.flush(suggestionsFor(60))));
    http.verify();
  });

  const tick = () => TestBed.inject(ApplicationRef).tick();
  const one = (id: string) => document.querySelector(`[data-testid=${id}]`) as HTMLElement | null;
  const input = (id: string) => one(id) as HTMLInputElement;

  function type(id: string, value: string): void {
    input(id).value = value;
    input(id).dispatchEvent(new Event('input'));
    tick();
  }

  describe('details', () => {
    function open(s: ScheduleView): void {
      ScheduleDetailsDialogComponent.open(dialog, s);
      tick();
    }

    it('shows description, machine, start, duration, interval and the applied flag', () => {
      open(sched());
      expect(textOf(one('sd-description'))).toBe('Belt check');
      expect(textOf(one('sd-machine'))).toBe('ConveyorBelt #1');
      expect(textOf(one('sd-start'))).toBe('2027-03-01 00:00');
      expect(textOf(one('sd-duration'))).toBe('30 minutes');
      expect(textOf(one('sd-interval'))).toBe('every 1 week');
      expect(textOf(one('sd-applied'))).toBe('no');
    });

    it('shows a hint to fix the time of an unconfirmed schedule', () => {
      open(sched());
      expect(textOf(one('sd-hint'))).toContain('Edit it to fix the time');
    });

    it('shows no hint for a confirmed schedule and its applied flag and interval', () => {
      open(sched({ exactTimeSpecified: true, applyToMonitoring: true, repeatEvery: 2, repeatUnit: 'months' }));
      expect(one('sd-hint')).toBeNull();
      expect(textOf(one('sd-applied'))).toBe('yes');
      expect(textOf(one('sd-interval'))).toBe('every 2 months');
    });

    it('asks again before it deletes, and then deletes', () => {
      open(sched());
      one('sd-delete')!.click();
      tick();
      expect(one('sd-delete-confirm')).toBeTruthy();
      expect(one('sd-edit')).toBeNull();
      http.expectNone({ method: 'DELETE', url: '/api/schedules/5' });
      one('sd-delete-cancel')!.click();
      tick();
      expect(one('sd-edit')).toBeTruthy();
      one('sd-delete')!.click();
      tick();
      one('sd-delete-confirm')!.click();
      http.expectOne({ method: 'DELETE', url: '/api/schedules/5' }).flush(null, { status: 204, statusText: 'No Content' });
    });

    it('shows the message when the delete is refused', () => {
      open(sched());
      one('sd-delete')!.click();
      tick();
      one('sd-delete-confirm')!.click();
      http.expectOne('/api/schedules/5').flush({ message: 'No schedule with the id 5' }, { status: 404, statusText: 'Not Found' });
      tick();
      expect(textOf(one('sd-error'))).toBe('No schedule with the id 5');
    });

    it('opens the edit dialog from Edit', async () => {
      open(sched());
      one('sd-edit')!.click();
      await new Promise((resolve) => setTimeout(resolve, 100));
      tick();
      expect(one('schedule-details')).toBeNull();
      expect(one('schedule-edit')).toBeTruthy();
    });
  });

  describe('edit', () => {
    function open(s: ScheduleView = sched({ startTime: '2027-03-01T06:30', applyToMonitoring: true })): void {
      ScheduleEditDialogComponent.open(dialog, s);
      tick();
    }

    it('is filled with the schedule', () => {
      open();
      expect(input('se-description').value).toBe('Belt check');
      expect((one('se-machine') as HTMLSelectElement).value).toBe('conveyorBelt');
      expect(input('se-date').value).toContain('2027');
      expect(input('se-time').value).toBe('06:30');
      expect(input('se-duration').value).toBe('30');
      expect((one('se-duration-unit') as HTMLSelectElement).value).toBe('minutes');
      expect(input('se-every').value).toBe('1');
      expect((one('se-every-unit') as HTMLSelectElement).value).toBe('weeks');
      expect(input('se-applied').checked).toBeTrue();
    });

    it('refuses invalid input with a message and saves nothing', () => {
      open();
      type('se-description', '');
      one('se-save')!.click();
      tick();
      expect(textOf(one('se-error'))).toContain('description');
      type('se-description', 'x');
      type('se-duration', '0');
      one('se-save')!.click();
      tick();
      expect(textOf(one('se-error'))).toContain('duration');
      type('se-duration', '5');
      type('se-time', '');
      one('se-save')!.click();
      tick();
      expect(textOf(one('se-error'))).toContain('start time');
      http.expectNone({ method: 'PUT' });
    });

    it('saves all fields with the start time and the applied flag, timePicked false', () => {
      open();
      type('se-description', 'Renamed');
      type('se-time', '07:45');
      type('se-duration', '2');
      type('se-every', '3');
      const unit = one('se-every-unit') as HTMLSelectElement;
      unit.value = 'months';
      unit.dispatchEvent(new Event('change'));
      input('se-applied').checked = false;
      input('se-applied').dispatchEvent(new Event('change'));
      one('se-save')!.click();
      const req = http.expectOne({ method: 'PUT', url: '/api/schedules/5' });
      expect(req.request.body).toEqual({
        description: 'Renamed', machine: 'conveyorBelt', startTime: '2027-03-01T07:45', duration: 2, durationUnit: 'minutes', repeatEvery: 3,
        repeatUnit: 'months', applyToMonitoring: false, timePicked: false,
      });
      req.flush(sched());
    });

    it('takes a typed date', () => {
      open();
      const date = input('se-date');
      date.value = '04/15/2027';
      date.dispatchEvent(new Event('input'));
      date.dispatchEvent(new Event('change'));
      tick();
      one('se-save')!.click();
      const req = http.expectOne({ method: 'PUT', url: '/api/schedules/5' });
      expect(req.request.body.startTime).toBe('2027-04-15T06:30');
      req.flush(sched());
    });

    it('shows the server message when the save is refused and stays open', () => {
      open();
      one('se-save')!.click();
      http.expectOne('/api/schedules/5').flush({ message: 'machine is wrong' }, { status: 400, statusText: 'Bad Request' });
      tick();
      expect(textOf(one('se-error'))).toBe('machine is wrong');
      expect(one('schedule-edit')).toBeTruthy();
    });

    it('closes without a request on Cancel', async () => {
      open();
      one('se-cancel')!.click();
      await new Promise((resolve) => setTimeout(resolve, 100));
      tick();
      expect(one('schedule-edit')).toBeNull();
      http.expectNone({ method: 'PUT' });
    });
  });

  describe('suggested slots', () => {
    function openFa(s: ScheduleView = sched({ startTime: '2027-03-01T00:00' })): void {
      ScheduleEditDialogComponent.open(dialog, s);
      tick();
    }

    /** Answers the suggestions request the dialog makes after its pause. */
    function answer(minutes: number, expected: Record<string, string> = {}): void {
      advance(300);
      const req = http.expectOne((r) => r.url === '/api/schedules/suggestions');
      for (const [key, value] of Object.entries(expected)) {
        expect(req.request.params.get(key)).toBe(value);
      }
      req.flush(suggestionsFor(minutes));
      advance(0);
      tick();
    }

    it('shows the default window and fetches the suggestions for the form duration', fakeAsync(() => {
      openFa();
      expect(input('se-window-start').value).toBe('08:00');
      expect(input('se-window-end').value).toBe('16:00');
      answer(60, { duration: '30', unit: 'minutes', windowStart: '08:00', windowEnd: '16:00' });
      expect(textOf(one('se-slot-best-range'))).toBe('23:30-00:30');
      expect(textOf(one('se-slot-best-depletion'))).toBe('3 %');
      expect(textOf(one('se-slot-alt-range'))).toBe('00:30-01:30');
      expect(textOf(one('se-slot-alt-depletion'))).toBe('12 %');
      flush();
    }));

    it('draws the chart with the profile and the shaded window and slots', fakeAsync(() => {
      openFa();
      answer(60);
      flush();
      expect(plotted.length).toBeGreaterThan(0);
      const last = plotted[plotted.length - 1];
      expect((last.data[0] as { y: number[] }).y.length).toBe(1440);
      expect((last.layout['shapes'] as unknown[]).length).toBe(4); // the window, the best slot (wrapping: two areas) and the alternative
    }));

    it('fetches again for another duration, unit or window and shows the new values', fakeAsync(() => {
      openFa();
      answer(60);
      type('se-duration', '120');
      answer(120, { duration: '120' });
      expect(textOf(one('se-slot-best-range'))).toBe('23:00-01:00');
      expect(textOf(one('se-slot-best-depletion'))).toBe('6 %');
      expect(textOf(one('se-slot-alt-range'))).toBe('00:15-02:15');
      expect(textOf(one('se-slot-alt-depletion'))).toBe('16 %');
      const unit = one('se-duration-unit') as HTMLSelectElement;
      unit.value = 'hours';
      unit.dispatchEvent(new Event('change'));
      tick();
      answer(120, { unit: 'hours' });
      type('se-window-start', '22:00');
      answer(60, { windowStart: '22:00' });
      flush();
    }));

    it('sends an empty duration when the form has none, so the backend counts 60 minutes', fakeAsync(() => {
      openFa();
      answer(60);
      type('se-duration', '');
      answer(60, { duration: '' });
      flush();
    }));

    it('does not fetch while a window time is incomplete', fakeAsync(() => {
      openFa();
      answer(60);
      type('se-window-end', '');
      advance(400);
      http.expectNone((r) => r.url === '/api/schedules/suggestions');
      flush();
    }));

    it('picking a slot sets only the time of day and the save sends timePicked', fakeAsync(() => {
      openFa(sched({ startTime: '2027-03-01T00:00' }));
      answer(60);
      one('se-slot-best')!.click();
      tick();
      expect(input('se-time').value).toBe('23:30');
      expect(input('se-date').value).toContain('2027');
      one('se-save')!.click();
      const req = http.expectOne({ method: 'PUT', url: '/api/schedules/5' });
      expect(req.request.body.startTime).toBe('2027-03-01T23:30');
      expect(req.request.body.timePicked).toBeTrue();
      req.flush(sched());
      flush();
    }));

    it('keeps timePicked true when the time is edited after picking, and false when nothing was picked', fakeAsync(() => {
      openFa();
      answer(60);
      one('se-slot-alt')!.click();
      tick();
      type('se-time', '05:05');
      one('se-save')!.click();
      const req = http.expectOne({ method: 'PUT', url: '/api/schedules/5' });
      expect(req.request.body.timePicked).toBeTrue();
      expect(req.request.body.startTime).toBe('2027-03-01T05:05');
      req.flush(sched());
      flush();
    }));

    it('sends timePicked false when no slot was picked', fakeAsync(() => {
      openFa();
      answer(60);
      one('se-save')!.click();
      const req = http.expectOne({ method: 'PUT', url: '/api/schedules/5' });
      expect(req.request.body.timePicked).toBeFalse();
      req.flush(sched());
      flush();
    }));
  });
});
