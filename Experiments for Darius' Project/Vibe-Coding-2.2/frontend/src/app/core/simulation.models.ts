/** A run as listed by GET /api/simulations and pushed (as part of its details) on /ws. */
export interface SimulationSummary {
  simulationId: number;
  name: string;
  /** RUNNING, FINISHED or FAILED. */
  state: string;
  failureReason: string;
  fullSimulation: boolean;
  machineKeys: string;
  /** ISO local date-time. */
  startTime: string;
  duration: number;
  totalConsumption: number;
  avgConsumption: number;
  countMachines: number;
}

/** The body of POST /api/simulations (Table 3.3 names). */
export interface RunRequestBody {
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
  packageOrder: 'COLOR_SORTED' | 'RANDOM';
  randomSeed: number;
  verboseLog: boolean;
}

/** The configuration of a run as served (chances 0 to 1, recovery in ms). */
export interface SimulationConfig {
  speedModifier: number;
  errorChance: number;
  nonRecoverableErrorChance: number;
  maxRetriesPerPackage: number;
  errorRecoveryTimeMs: number;
  randomSeed: number;
  redPackagesCount: number;
  bluePackagesCount: number;
  packageOrder: string;
  verboseLog: boolean;
}

/** The results of a started slot (Table 4.3). */
export interface SlotResultView {
  machineName: string;
  processedPackagesCount: number;
  errorCount: number;
  downtimeMs: number;
  simulatedDurationMs: number;
  realDurationMs: number;
  consumption: number;
  throughput: number;
  duration: number;
}

/** A slot of a run; {@code actionLog} is null in pushed messages and empty before the slot started. */
export interface SimulationMachine {
  id: number;
  name: string;
  slotKey: string;
  slotIndex: number;
  currentState: string;
  running: boolean;
  result: SlotResultView | null;
  actionLog: string[] | null;
}

/** GET /api/simulations/{id}: the run with its configuration and slots. */
export interface SimulationDetails extends SimulationSummary {
  config: SimulationConfig;
  machines: SimulationMachine[];
}
