/** A schedule as served by GET /api/schedules (Table 5.1); `startTime` is `yyyy-MM-ddTHH:mm`. */
export interface ScheduleView {
  id: number;
  description: string;
  machine: string;
  duration: number;
  durationUnit: string;
  repeatEvery: number;
  repeatUnit: string;
  startTime: string;
  exactTimeSpecified: boolean;
  applyToMonitoring: boolean;
  /** First occurrence at or after now (backend clock), `yyyy-MM-ddTHH:mm`, or null. */
  nextOccurrence: string | null;
}

/** One occurrence in a calendar range (GET /api/schedules/occurrences). */
export interface Occurrence {
  scheduleId: number;
  description: string;
  machine: string;
  startTime: string;
  exactTimeSpecified: boolean;
}

/** The body of POST /api/schedules. */
export interface ScheduleBody {
  description: string;
  machine: string;
  startDate: string;
  duration: number;
  durationUnit: string;
  repeatEvery: number;
  repeatUnit: string;
}

/** The six schedule machines in line order with their fixed calendar colours. */
export const SCHEDULE_MACHINES: readonly { key: string; label: string; border: string; background: string }[] = [
  { key: 'sortingLine', label: 'SortingLine #1', border: '#1565c0', background: '#e3f2fd' },
  { key: 'vacuumGripper1', label: 'VacuumGripper #1', border: '#6a1b9a', background: '#f3e5f5' },
  { key: 'conveyorBelt', label: 'ConveyorBelt #1', border: '#2e7d32', background: '#e8f5e9' },
  { key: 'vacuumGripper2', label: 'VacuumGripper #2', border: '#e65100', background: '#fff3e0' },
  { key: 'multiProcessing', label: 'MultiProcessingwithOven #1', border: '#c62828', background: '#ffebee' },
  { key: 'highBay', label: 'HighBay #1', border: '#00695c', background: '#e0f2f1' },
];

/** The body of PUT /api/schedules/{id} (SCH-5). */
export interface ScheduleUpdateBody {
  description: string;
  machine: string;
  /** `yyyy-MM-ddTHH:mm`. */
  startTime: string;
  duration: number;
  durationUnit: string;
  repeatEvery: number;
  repeatUnit: string;
  applyToMonitoring: boolean;
  timePicked: boolean;
}

export const DURATION_UNITS = ['minutes', 'hours'] as const;
export const REPEAT_UNITS = ['hours', 'days', 'weeks', 'months', 'years'] as const;

/** A suggested slot (SCH-6); `start` and `end` are `HH:mm`, the end may be past midnight. */
export interface SlotView {
  start: string;
  end: string;
  depletionPercent: number;
  distance: number;
}

/** GET /api/schedules/suggestions. */
export interface SuggestionsView {
  durationMinutes: number;
  windowStart: string;
  windowEnd: string;
  /** Percent for each minute of the day, 1440 values. */
  profile: number[];
  best: SlotView;
  alternative: SlotView | null;
}

/** One hour of the simulated timeline (SCH-9); `time` is `yyyy-MM-ddTHH:mm`, the error rate in percent. */
export interface TimelinePoint {
  time: string;
  throughput: number;
  errorRate: number;
  score: number;
}

/** A suggested maintenance hour: its date, one-hour range `from` to `to` (`HH:mm`) and values. */
export interface HourView {
  date: string;
  from: string;
  to: string;
  throughput: number;
  errorRate: number;
  score: number;
}

/** GET /api/schedules/timeline?machine=<scheduleKey>. */
export interface TimelineView {
  machine: string;
  year: number;
  month: number;
  points: TimelinePoint[];
  best: HourView;
  secondBest: HourView;
}
