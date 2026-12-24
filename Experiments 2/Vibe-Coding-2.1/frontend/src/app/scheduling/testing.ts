import { ListedSchedule } from '../core/models';

/** Support for unit tests of the scheduling views. */
export function listed(changes: Partial<ListedSchedule> = {}): ListedSchedule {
  return {
    id: 1,
    description: 'Belt check',
    machine: 'conveyorBelt',
    duration: 30,
    durationUnit: 'minutes',
    repeatEvery: 1,
    repeatUnit: 'weeks',
    startTime: '2026-03-04T00:00',
    exactTimeSpecified: false,
    applyToMonitoring: false,
    nextOccurrence: '2026-03-11T00:00',
    ...changes
  };
}
