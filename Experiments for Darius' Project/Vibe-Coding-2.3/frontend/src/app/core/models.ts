/** A monitored machine as GET /api/machines and the WebSocket `machine` message deliver it. */
export interface Machine {
  id: number;
  machineId: string;
  lineIndex: number;
  registrationIndex: number;
  /** The machine type, for example VacuumGripper. */
  name: string;
  displayName: string;
  mqttTopic: string;
  state: string;
  temperature: number;
  rpm: number;
  co2PerEvent: number;
  electricityKwhPerEvent: number;
  lastMaintenance: string;
  maintenanceDue: string;
  /** Attributes of the machine's type (Table 3.1). */
  [attribute: string]: unknown;
}

export interface Stats {
  /** -1 when unknown. */
  healthScore: number;
  totalCo2Emissions: number;
  totalEnergyConsumption: number;
}

/** Message pushed over /ws. */
export interface PushMessage {
  type: string;
  data: unknown;
}

/** A simulation run as GET /api/simulations and the pushed `simulation` message deliver it (the list fields). */
export interface SimulationSummary {
  simulationId: number;
  name: string;
  /** RUNNING, FINISHED or FAILED. */
  state: string;
  failureReason: string | null;
  fullSimulation: boolean;
  machineKeys: string;
  /** ISO local date and time of the start. */
  startTime: string;
  /** Whole seconds. */
  duration: number;
  /** Wh. */
  totalConsumption: number;
  countMachines: number;
}

/** The body of POST /api/simulations (Table 3.3 names). */
export interface SimulationRequest {
  simulationName: string;
  simulationSpeed: number;
  allMachines: boolean;
  machineKeys: string;
  errorChancePercent: number;
  nonRecoverableErrorChancePercent: number;
  maxRetriesPerPackage: number;
  errorRecoveryTimeSec: number;
  redPackagesCount: number;
  bluePackagesCount: number;
  packageOrder: string;
  randomSeed: number;
  verboseLog: boolean;
}

/** One slot of a run (GET /api/simulations/{id}). */
export interface SimulationSlot {
  simMachineId: number;
  slotKey: string;
  /** Slot machine name; both grippers are vacuumGripper. */
  name: string;
  currentState: string;
  running: boolean;
  simConfig: { redPackagesCount: number; bluePackagesCount: number };
  /** Null until the slot has started. */
  result: SimulationResult | null;
  /** The log window; missing in pushed run messages. */
  actionLog?: string[];
}

/** The results of one slot (Table 4.3). */
export interface SimulationResult {
  processedPackagesCount: number;
  totalPackagesCount: number;
  errorCount: number;
  downtimeMs: number;
  /** Plant duration. */
  simulatedDurationMs: number;
  realDurationMs: number;
  /** Whole seconds; 0 for a stopped slot. */
  duration: number;
  /** Wh. */
  consumption: number;
  /** Workpieces per hour. */
  throughput: number;
}

/** A run with its slots in line order. */
export interface SimulationDetails extends SimulationSummary {
  /** Wh per simulated machine. */
  avgConsumption: number;
  simMachines: SimulationSlot[];
}

/** Data of a `simulationLog` message: the whole current window of one slot. */
export interface SimulationLogMessage {
  simulationId: number;
  simMachineId: number;
  slotKey: string;
  lines: string[];
}

/** The body of POST /api/schedules; all fields are required (SCH-1). */
export interface ScheduleRequest {
  description: string;
  /** A schedule key, for example vacuumGripper1. */
  machine: string;
  /** yyyy-MM-dd. */
  startDate: string;
  duration: number;
  durationUnit: string;
  repeatEvery: number;
  repeatUnit: string;
}

/** One occurrence of a schedule as the calendar shows it. */
export interface Occurrence {
  scheduleId: number;
  description: string;
  machine: string;
  /** yyyy-MM-ddTHH:mm, local time of the backend. */
  start: string;
  /** False while the schedule is unconfirmed. */
  exactTimeSpecified: boolean;
}

/** The answer of GET /api/schedules/occurrences. */
export interface CalendarData {
  /** The backend's date, yyyy-MM-dd. */
  today: string;
  occurrences: Occurrence[];
}

/** A schedule as GET /api/schedules returns it. */
export interface Schedule {
  scheduleId: number;
  description: string;
  machine: string;
  duration: number;
  durationUnit: string;
  repeatEvery: number;
  repeatUnit: string;
  /** yyyy-MM-ddTHH:mm. */
  startTime: string;
  /** True once the schedule is confirmed. */
  exactTimeSpecified: boolean;
  applyToMonitoring: boolean;
  /** First occurrence at or after now, yyyy-MM-ddTHH:mm; null if there is none. */
  nextOccurrence: string | null;
}

/** The body of PUT /api/schedules/{id}. */
export interface ScheduleUpdate {
  description: string;
  machine: string;
  duration: number;
  durationUnit: string;
  repeatEvery: number;
  repeatUnit: string;
  startTime: string;
  applyToMonitoring: boolean;
  /** The user picked a suggested slot during this edit. */
  timePicked: boolean;
}

/** A suggested maintenance slot (SCH-6). */
export interface SuggestedSlot {
  /** HH:mm. */
  start: string;
  /** HH:mm; may be earlier than `start` when the slot runs past midnight. */
  end: string;
  depletionPercent: number;
}

/** The answer of GET /api/schedules/suggestions. */
export interface Suggestions {
  windowStart: string;
  windowEnd: string;
  durationMinutes: number;
  /** Throughput in percent for each minute of the day. */
  profile: number[];
  /** The best slot, then the alternative if it differs. */
  slots: SuggestedSlot[];
}

/** One hour of the time-planning timeline (generated values, SCH-9). */
export interface TimelinePoint {
  /** yyyy-MM-ddTHH:mm. */
  time: string;
  throughput: number;
  /** Percent. */
  errorRate: number;
}

/** The answer of GET /api/schedules/timeline. */
export interface TimelineData {
  machine: string;
  /** yyyy-MM. */
  month: string;
  points: TimelinePoint[];
  /** The best hour, then the second best. */
  suggestions: TimelinePoint[];
}
