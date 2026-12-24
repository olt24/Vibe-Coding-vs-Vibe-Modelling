import { Schedule } from '../core/models';
import { amountText, dateTimeText, unconfirmed, upcoming } from './schedule-lists';
import { formOf, toUpdate, validateEdit } from './schedule-edit';

function schedule(id: number, confirmed: boolean, next: string | null = '2027-01-01T00:00'): Schedule {
  return {
    scheduleId: id, description: 'S' + id, machine: 'highBay', duration: 30, durationUnit: 'minutes', repeatEvery: 1,
    repeatUnit: 'weeks', startTime: '2027-03-05T13:30', exactTimeSpecified: confirmed, applyToMonitoring: false, nextOccurrence: next,
  };
}

const ids = (list: Schedule[]) => list.map((s) => s.scheduleId);

describe('schedule lists', () => {
  it('shows the three confirmed schedules with the earliest next occurrence', () => {
    const all = [
      schedule(1, true, '2027-05-01T00:00'),
      schedule(2, true, '2027-02-01T09:00'),
      schedule(3, false, '2027-01-01T00:00'),
      schedule(4, true, null),
      schedule(5, true, '2027-02-01T08:00'),
      schedule(6, true, '2027-09-01T00:00'),
    ];
    expect(ids(upcoming(all))).toEqual([5, 2, 1]);
  });

  it('shows the first three unconfirmed schedules in creation order', () => {
    expect(ids(unconfirmed([schedule(9, false), schedule(2, false), schedule(3, true), schedule(4, false), schedule(5, false)]))).toEqual([2, 4, 5]);
  });

  it('writes amounts and times', () => {
    expect(amountText(1, 'weeks')).toBe('1 week');
    expect(amountText(2, 'hours')).toBe('2 hours');
    expect(dateTimeText('2027-03-10T13:30')).toBe('2027-03-10 13:30');
  });
});

describe('schedule edit form', () => {
  it('is filled with the stored values and sends them back', () => {
    const form = formOf(schedule(1, false));
    expect(form.time).toBe('13:30');
    expect(form.startDate).toEqual(new Date(2027, 2, 5));
    expect(validateEdit(form)).toBeNull();
    expect(toUpdate(form, false)).toEqual({
      description: 'S1', machine: 'highBay', duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks',
      startTime: '2027-03-05T13:30', applyToMonitoring: false, timePicked: false,
    });
  });

  it('needs a time and the checks of creation', () => {
    const form = formOf(schedule(1, false));
    expect(validateEdit({ ...form, time: '' })).toContain('time');
    expect(validateEdit({ ...form, time: '24:00' })).toContain('time');
    expect(validateEdit({ ...form, duration: 0 })).toContain('duration');
    expect(validateEdit({ ...form, description: ' ' })).toContain('description');
  });
});
