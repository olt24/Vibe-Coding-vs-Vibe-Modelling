import { ScheduleForm, editFormOf, editProblemOf, emptyForm, problemOf, requestOf, updateOf } from './schedule-form';

describe('schedule form', () => {
  const belt = (changes: Partial<ScheduleForm> = {}): ScheduleForm => ({
    ...emptyForm(),
    description: 'Belt check',
    machine: 'conveyorBelt',
    startDate: new Date(2026, 2, 4),
    duration: 30,
    repeatEvery: 1,
    ...changes
  });

  it('builds the request of AC-13', () => {
    expect(problemOf(belt())).toBeNull();
    expect(requestOf(belt())).toEqual({
      description: 'Belt check',
      machine: 'conveyorBelt',
      startDate: '2026-03-04',
      duration: 30,
      durationUnit: 'minutes',
      repeatEvery: 1,
      repeatUnit: 'weeks'
    });
  });

  it('requires every field and positive whole numbers', () => {
    const cases: [Partial<ScheduleForm>, string][] = [
      [{ description: ' ' }, 'description'],
      [{ machine: null }, 'machine'],
      [{ startDate: null }, 'date'],
      [{ startDate: new Date(NaN) }, 'date'],
      [{ duration: null }, 'duration'],
      [{ duration: 0 }, 'duration'],
      [{ duration: 1.5 }, 'duration'],
      [{ repeatEvery: -1 }, 'interval'],
      [{ repeatEvery: 2147483648 }, 'interval']
    ];
    for (const [changes, word] of cases) {
      expect(problemOf(belt(changes))).withContext(word).toContain(word);
    }
  });

  it('edits a stored schedule and sends its start with the time of day', () => {
    const form = editFormOf({
      id: 7,
      description: 'Belt check',
      machine: 'conveyorBelt',
      duration: 30,
      durationUnit: 'minutes',
      repeatEvery: 1,
      repeatUnit: 'weeks',
      startTime: '2026-03-04T23:30',
      exactTimeSpecified: true,
      applyToMonitoring: false
    });
    expect([form.startTime, form.startDate!.getDate()]).toEqual(['23:30', 4]);

    expect(updateOf({ ...form, startTime: '06:15', applyToMonitoring: true }, false)).toEqual({
      description: 'Belt check',
      machine: 'conveyorBelt',
      startTime: '2026-03-04T06:15',
      duration: 30,
      durationUnit: 'minutes',
      repeatEvery: 1,
      repeatUnit: 'weeks',
      applyToMonitoring: true,
      timePicked: false
    });
    expect(editProblemOf(form)).toBeNull();
    expect(editProblemOf({ ...form, startTime: '' })).toContain('time');
    expect(editProblemOf({ ...form, duration: null })).toContain('duration');
  });

  it('starts empty', () => {
    expect(problemOf(emptyForm())).not.toBeNull();
  });
});
