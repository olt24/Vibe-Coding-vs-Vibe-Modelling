import { emptyScheduleForm, ScheduleForm, toScheduleBody, validateSchedule } from './schedule-form';

describe('schedule form', () => {
  const valid = (patch: Partial<ScheduleForm> = {}): ScheduleForm => ({
    description: 'Belt check', machine: 'conveyorBelt', startDate: '2027-03-01', duration: 30, durationUnit: 'minutes',
    repeatEvery: 1, repeatUnit: 'weeks', ...patch,
  });

  it('starts empty with minutes and weeks preselected', () => {
    expect(emptyScheduleForm()).toEqual({ description: '', machine: '', startDate: '', duration: null, durationUnit: 'minutes', repeatEvery: null, repeatUnit: 'weeks' });
  });

  it('accepts a valid form', () => {
    expect(validateSchedule(valid())).toBeNull();
  });

  it('refuses an empty form field by field, naming the problem', () => {
    expect(validateSchedule(valid({ description: '' }))).toContain('description');
    expect(validateSchedule(valid({ description: '   ' }))).toContain('description');
    expect(validateSchedule(valid({ machine: '' }))).toContain('machine');
    expect(validateSchedule(valid({ machine: 'toaster' }))).toContain('machine');
    expect(validateSchedule(valid({ startDate: '' }))).toContain('start date');
    expect(validateSchedule(valid({ startDate: '2027-02-30' }))).toContain('start date');
    expect(validateSchedule(valid({ startDate: '1969-12-31' }))).toContain('1970');
    expect(validateSchedule(valid({ duration: null }))).toContain('duration');
    expect(validateSchedule(valid({ repeatEvery: null }))).toContain('interval');
  });

  it('requires duration and interval to be positive integers', () => {
    for (const bad of [0, -1, 1.5, NaN, 2147483648]) {
      expect(validateSchedule(valid({ duration: bad }))).toContain('duration');
      expect(validateSchedule(valid({ repeatEvery: bad }))).toContain('interval');
    }
    expect(validateSchedule(valid({ duration: 1, repeatEvery: 2147483647 }))).toBeNull();
  });

  it('builds the request body', () => {
    expect(toScheduleBody(valid({ durationUnit: 'hours', repeatUnit: 'months' }))).toEqual({
      description: 'Belt check', machine: 'conveyorBelt', startDate: '2027-03-01', duration: 30, durationUnit: 'hours', repeatEvery: 1, repeatUnit: 'months',
    });
  });
});
