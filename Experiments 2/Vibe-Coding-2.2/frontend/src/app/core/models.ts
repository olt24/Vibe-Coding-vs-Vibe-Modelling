/** A monitored machine as served by GET /api/machines and pushed on /ws (Table 5.1, Table 3.1). */
export interface Machine {
  machineId: string;
  lineIndex: number;
  registrationIndex: number;
  /** The machine type (Table 3.2). */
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
  /** The attributes of the machine's type (Table 3.1). */
  [attribute: string]: string | number | boolean | null;
}

/** GET /api/stats. A health score of -1 means unknown. */
export interface GlobalStats {
  healthScore: number;
  totalCo2Emissions: number;
  totalEnergyConsumption: number;
}
