import { ScheduleView } from '../core/schedule.models';
import { confirmedPreview, displayTime, unconfirmedPreview } from './schedule-lists';
import { editFormOf, plural, toUpdateBody, validateEdit } from './schedule-form';

function schedule(id: number, exact: boolean, next: string | null, patch: Partial<ScheduleView> = {}): ScheduleView {
  return {
    id, description: `s${id}`, machine: 'highBay', duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks',
    startTime: '2027-03-01T00:00', exactTimeSpecified: exact, applyToMonitoring: false, nextOccurrence: next, ...patch,
  };
}

describe('schedule lists', () => {
  it('lists up to 3 confirmed schedules ordered by next occurrence', () => {
    const list = [
      schedule(1, true, '2027-03-05T08:00'), schedule(2, true, '2027-03-02T08:00'), schedule(3, true, '2027-03-09T08:00'),
      schedule(4, true, '2027-03-03T08:00'), schedule(5, false, '2027-03-01T00:00'),
    ];
    expect(confirmedPreview(list).map((s) => s.id)).toEqual([2, 4, 1]);
  });

  it('breaks ties by id and leaves out schedules without a next occurrence', () => {
    const list = [schedule(7, true, '2027-03-02T08:00'), schedule(3, true, '2027-03-02T08:00'), schedule(9, true, null)];
    expect(confirmedPreview(list).map((s) => s.id)).toEqual([3, 7]);
  });

  it('lists up to 3 unconfirmed schedules in creation order', () => {
    const list = [schedule(9, false, null), schedule(2, false, null), schedule(5, true, 'x'), schedule(4, false, null), schedule(7, false, null)];
    expect(unconfirmedPreview(list).map((s) => s.id)).toEqual([2, 4, 7]);
  });

  it('does not change its input', () => {
    const list = [schedule(2, true, '2027-03-05T00:00'), schedule(1, true, '2027-03-01T00:00')];
    confirmedPreview(list);
    unconfirmedPreview(list);
    expect(list.map((s) => s.id)).toEqual([2, 1]);
  });

  it('shows a time without the T', () => {
    expect(displayTime('2027-03-01T06:30')).toBe('2027-03-01 06:30');
  });
});

describe('schedule edit form', () => {
  const base = editFormOf(schedule(1, false, null, { startTime: '2027-03-01T06:30', applyToMonitoring: true }));

  it('is filled from the schedule', () => {
    expect(base).toEqual({
      description: 's1', machine: 'highBay', startDate: '2027-03-01', startTimeOfDay: '06:30', duration: 30, durationUnit: 'minutes',
      repeatEvery: 1, repeatUnit: 'weeks', applyToMonitoring: true,
    });
    expect(validateEdit(base)).toBeNull();
  });

  it('applies the create checks and checks the time of day', () => {
    expect(validateEdit({ ...base, description: '' })).toContain('description');
    expect(validateEdit({ ...base, duration: 0 })).toContain('duration');
    expect(validateEdit({ ...base, startDate: '' })).toContain('start date');
    for (const bad of ['', '6:30', '24:00', '12:60', 'ab:cd']) {
      expect(validateEdit({ ...base, startTimeOfDay: bad })).toContain('start time');
    }
    expect(validateEdit({ ...base, startTimeOfDay: '23:59' })).toBeNull();
  });

  it('builds the update with the start time, the applied flag and timePicked false by default', () => {
    expect(toUpdateBody(base)).toEqual({
      description: 's1', machine: 'highBay', startTime: '2027-03-01T06:30', duration: 30, durationUnit: 'minutes', repeatEvery: 1,
      repeatUnit: 'weeks', applyToMonitoring: true, timePicked: false,
    });
    expect(toUpdateBody(base, true).timePicked).toBeTrue();
  });

  it('writes counts with singular and plural units', () => {
    expect(plural(1, 'weeks')).toBe('1 week');
    expect(plural(2, 'weeks')).toBe('2 weeks');
    expect(plural(1, 'hours')).toBe('1 hour');
    expect(plural(30, 'minutes')).toBe('30 minutes');
  });
});
