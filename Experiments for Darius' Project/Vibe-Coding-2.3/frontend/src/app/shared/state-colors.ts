export interface StateColor {
  fill: string;
  text: string;
}

/** The states in SRS order; each has its own colour (MON-4). */
export const ALL_STATES = [
  'STOPPED',
  'RUNNING',
  'UNINITIALIZED_IDLE',
  'INITIALIZED_IDLE',
  'UNINITIALIZED_ACTIVE',
  'INITIALIZED_ACTIVE',
  'ERROR',
] as const;

export const STATE_COLORS: Record<string, StateColor> = {
  STOPPED: { fill: '#9e9e9e', text: '#000000' },
  RUNNING: { fill: '#2e7d32', text: '#ffffff' },
  UNINITIALIZED_IDLE: { fill: '#fbc02d', text: '#000000' },
  INITIALIZED_IDLE: { fill: '#1976d2', text: '#ffffff' },
  UNINITIALIZED_ACTIVE: { fill: '#ef6c00', text: '#000000' },
  INITIALIZED_ACTIVE: { fill: '#00897b', text: '#ffffff' },
  ERROR: { fill: '#c62828', text: '#ffffff' },
};

const UNKNOWN: StateColor = { fill: '#e0e0e0', text: '#000000' };

export function stateColor(state: string): StateColor {
  return STATE_COLORS[state] ?? UNKNOWN;
}
