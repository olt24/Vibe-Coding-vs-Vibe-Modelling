/** Data of the backend API. Field names are those of the SRS (Tables 3.1 and 5.1). */
export type MachineState =
  | 'STOPPED'
  | 'RUNNING'
  | 'UNINITIALIZED_IDLE'
  | 'INITIALIZED_IDLE'
  | 'UNINITIALIZED_ACTIVE'
  | 'INITIALIZED_ACTIVE'
  | 'ERROR';

interface MachineBase {
  id: number;
  machineId: string;
  lineIndex: number;
  registrationIndex: number;
  displayName: string;
  mqttTopic: string;
  state: MachineState;
  temperature: number;
  rpm: number;
  co2PerEvent: number;
  electricityKwhPerEvent: number;
  lastMaintenance: string;
  maintenanceDue: string;
}

export interface SortingLine extends MachineBase {
  name: 'SortingLine';
  conveyorRunning: boolean;
  compressorRunning: boolean;
  actRedEjector: boolean;
}

export interface VacuumGripper extends MachineBase {
  name: 'VacuumGripper';
  actVerticalUp: boolean;
  actVerticalDown: boolean;
  actRotRight: boolean;
  actRotLeft: boolean;
  actArmOut: boolean;
  actArmIn: boolean;
  compressorOn: boolean;
  valve: boolean;
  rotation: number;
  height: number;
  forward: number;
}

export interface ConveyorBelt extends MachineBase {
  name: 'ConveyorBelt';
  forward: boolean;
  conveyorRunning: boolean;
}

export interface MultiProcessing extends MachineBase {
  name: 'MultiProcessingwithOven';
  conveyorRunning: boolean;
  actOvenInward: boolean;
  sensOven: boolean;
  ovenLight: boolean;
  actGripperToOven: boolean;
  sensTurntablePosVacuum: boolean;
  actRotClockwise: boolean;
  sensTurntablePosSaw: boolean;
  actSaw: boolean;
  conveyorForward: boolean;
  compressor: boolean;
}

export interface HighBay extends MachineBase {
  name: 'HighBay';
  actDown: boolean;
  actUp: boolean;
  actCantileverForward: boolean;
  actCantileverBackward: boolean;
}

export type Machine = SortingLine | VacuumGripper | ConveyorBelt | MultiProcessing | HighBay;

export interface GlobalStats {
  healthScore: number;
  totalCo2Emissions: number;
  totalEnergyConsumption: number;
}

export type RunState = 'RUNNING' | 'FINISHED' | 'FAILED';

export type PackageOrder = 'COLOR_SORTED' | 'RANDOM';

export type SlotKey =
  | 'sortingLine'
  | 'vacuumGripper-1'
  | 'conveyorBelt'
  | 'vacuumGripper-2'
  | 'multiProcessing'
  | 'highBay';

/** The stored configuration of a run; chances from 0 to 1, the recovery time in milliseconds. */
export interface SimConfig {
  id: number;
  speedModifier: number;
  errorChance: number;
  nonRecoverableErrorChance: number;
  maxRetriesPerPackage: number;
  errorRecoveryTimeMs: number;
  randomSeed: number;
  redPackagesCount: number;
  bluePackagesCount: number;
  packageOrder: PackageOrder;
  verboseLog: boolean;
  processName?: string;
}

export interface SimMachineResult {
  simMachineResultId: number | null;
  machineName: string;
  processedPackagesCount: number;
  errorCount: number;
  downtimeMs: number;
  simulatedDurationMs: number;
  realDurationMs: number;
  duration: number;
  consumption: number;
  throughput: number;
}

/** A slot of a run. Only a single run read over REST carries the action logs. */
export interface SimMachine {
  id: number;
  name: string;
  slotKey: SlotKey;
  currentState: string;
  running: boolean;
  config: SimConfig;
  result: SimMachineResult | null;
  actionLog?: string[];
}

export interface Simulation {
  simulationId: number;
  name: string;
  state: RunState;
  failureReason: string | null;
  fullSimulation: boolean;
  machineKeys: string;
  /** Local date and time of the backend, as `yyyy-MM-ddTHH:mm:ss.SSS`. */
  startTime: string;
  duration: number;
  totalConsumption: number;
  avgConsumption: number;
  countMachines: number;
  config: SimConfig;
  machines: SimMachine[];
}

/** The whole action log window of one slot, as pushed while it changes. */
export interface LogWindow {
  simulationId: number;
  slotKey: SlotKey;
  actionLog: string[];
}

/** The body of a request for a new run, with the names of SRS Table 3.3. */
export interface RunRequest {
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
  packageOrder: PackageOrder;
  randomSeed: number;
  verboseLog: boolean;
}

/** The schedule keys of the machines (SRS Table 1.2). */
export type ScheduleMachine =
  | 'sortingLine'
  | 'vacuumGripper1'
  | 'conveyorBelt'
  | 'vacuumGripper2'
  | 'multiProcessing'
  | 'highBay';

export type DurationUnit = 'minutes' | 'hours';

export type RepeatUnit = 'hours' | 'days' | 'weeks' | 'months' | 'years';

export interface Schedule {
  id: number;
  description: string;
  machine: ScheduleMachine;
  duration: number;
  durationUnit: DurationUnit;
  repeatEvery: number;
  repeatUnit: RepeatUnit;
  /** Local date and time of the backend, as `yyyy-MM-ddTHH:mm`. */
  startTime: string;
  exactTimeSpecified: boolean;
  applyToMonitoring: boolean;
}

/** A schedule as listed, with its first occurrence from now on by the backend's clock. */
export interface ListedSchedule extends Schedule {
  nextOccurrence: string | null;
}

/** The body of a request that changes a schedule. */
export interface ScheduleUpdate extends Omit<Schedule, 'id' | 'exactTimeSpecified'> {
  /** Whether the user chose a suggested slot while editing. */
  timePicked: boolean;
}

/** The body of a request for a new schedule. */
export interface NewSchedule {
  description: string;
  machine: ScheduleMachine;
  startDate: string;
  duration: number;
  durationUnit: DurationUnit;
  repeatEvery: number;
  repeatUnit: RepeatUnit;
}

export interface Occurrence {
  scheduleId: number;
  description: string;
  machine: ScheduleMachine;
  start: string;
  exactTimeSpecified: boolean;
}

/** The occurrences of a range of days; `today` is the day by the backend's clock. */
export interface OccurrenceRange {
  today: string;
  from: string;
  to: string;
  occurrences: Occurrence[];
}

/** A suggested time of day, which may run past midnight, with its throughput depletion in percent. */
export interface SlotSuggestion {
  start: string;
  end: string;
  depletion: number;
}

export interface Suggestions {
  durationMinutes: number;
  windowStart: string;
  windowEnd: string;
  /** The throughput of every minute of the day in percent. */
  profile: number[];
  /** The best slot and, if it differs, the alternative. */
  slots: SlotSuggestion[];
}

/** One hour of a simulated timeline; the error rate is in percent. */
export interface TimelinePoint {
  time: string;
  throughput: number;
  errorRate: number;
}

/** A suggested hour for a maintenance, with its one-hour range. */
export interface TimelineHour {
  start: string;
  end: string;
  throughput: number;
  errorRate: number;
  score: number;
}

/** The simulated hourly throughput of a machine for a month and its best hours (SRS SCH-9). */
export interface Timeline {
  machine: ScheduleMachine;
  year: number;
  month: number;
  points: TimelinePoint[];
  best: TimelineHour;
  secondBest: TimelineHour;
}

/** A message of the backend's WebSocket. Types not listed here are ignored. */
export type PushMessage =
  | { type: 'machine'; data: Machine }
  | { type: 'stats'; data: GlobalStats }
  | { type: 'simulation'; data: Simulation }
  | { type: 'simulationLog'; data: LogWindow }
  | { type: 'schedules'; data: null };
