import { SCHEDULE_MACHINES, ScheduleForm, dateKey, emptyForm, toRequest, validate } from './schedule-config';

function valid(extra: Partial<ScheduleForm> = {}): ScheduleForm {
  return {
    ...emptyForm(), description: 'Belt check', machine: 'conveyorBelt', startDate: new Date(2027, 2, 5), duration: 30, repeatEvery: 1,
    ...extra,
  };
}

describe('schedule-config', () => {
  it('has the six schedule keys in line order with six different colours', () => {
    expect(SCHEDULE_MACHINES.map((m) => m.key)).toEqual(['sortingLine', 'vacuumGripper1', 'conveyorBelt', 'vacuumGripper2', 'multiProcessing', 'highBay']);
    expect(new Set(SCHEDULE_MACHINES.map((m) => m.colour)).size).toBe(6);
  });

  it('accepts a complete form and refuses the empty one', () => {
    expect(validate(valid())).toBeNull();
    expect(validate(emptyForm())).toContain('description');
  });

  it('names each problem', () => {
    expect(validate(valid({ description: '  ' }))).toContain('description');
    expect(validate(valid({ machine: '' }))).toContain('machine');
    expect(validate(valid({ startDate: null }))).toContain('date');
    expect(validate(valid({ startDate: new Date('nonsense') }))).toContain('date');
    expect(validate(valid({ duration: 0 }))).toContain('duration');
    expect(validate(valid({ duration: 1.5 }))).toContain('duration');
    expect(validate(valid({ duration: null }))).toContain('duration');
    expect(validate(valid({ durationUnit: '' }))).toContain('unit');
    expect(validate(valid({ repeatEvery: -1 }))).toContain('interval');
    expect(validate(valid({ repeatEvery: 3000000000 }))).toContain('interval');
    expect(validate(valid({ repeatUnit: '' }))).toContain('unit');
  });

  it('sends the picked local date', () => {
    expect(dateKey(new Date(2027, 0, 1, 0, 0))).toBe('2027-01-01');
    expect(toRequest(valid())).toEqual({
      description: 'Belt check', machine: 'conveyorBelt', startDate: '2027-03-05', duration: 30, durationUnit: 'minutes',
      repeatEvery: 1, repeatUnit: 'weeks',
    });
  });
});
