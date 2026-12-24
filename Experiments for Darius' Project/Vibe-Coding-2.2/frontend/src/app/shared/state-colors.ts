/** The seven state values of a machine (Table 3.1), in the order of the table. */
export const STATES = [
  'STOPPED',
  'RUNNING',
  'UNINITIALIZED_IDLE',
  'INITIALIZED_IDLE',
  'UNINITIALIZED_ACTIVE',
  'INITIALIZED_ACTIVE',
  'ERROR',
] as const;

export type MachineStateName = (typeof STATES)[number];

/** One distinct colour per state value (MON-4). */
export const STATE_COLORS: Record<MachineStateName, string> = {
  STOPPED: '#9e9e9e',
  RUNNING: '#4caf50',
  UNINITIALIZED_IDLE: '#ffb74d',
  INITIALIZED_IDLE: '#64b5f6',
  UNINITIALIZED_ACTIVE: '#ba68c8',
  INITIALIZED_ACTIVE: '#4dd0e1',
  ERROR: '#e53935',
};

const FALLBACK = '#e0e0e0';

/** Fill colour of a state; unknown text gets a neutral colour. */
export function stateColor(state: string): string {
  return (STATE_COLORS as Record<string, string>)[state] ?? FALLBACK;
}

/** Text colour with enough contrast on the state's fill. */
export function stateTextColor(state: string): string {
  return state === 'ERROR' ? '#ffffff' : '#000000';
}
