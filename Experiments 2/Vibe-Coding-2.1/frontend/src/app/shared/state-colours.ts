import { MachineState } from '../core/models';

/** One colour per state value (SRS MON-4), all light enough for dark text. */
export const STATE_COLOURS: Record<MachineState, string> = {
  STOPPED: '#cfd8dc',
  RUNNING: '#81c784',
  UNINITIALIZED_IDLE: '#ffe082',
  INITIALIZED_IDLE: '#90caf9',
  UNINITIALIZED_ACTIVE: '#ffab91',
  INITIALIZED_ACTIVE: '#ce93d8',
  ERROR: '#ef7070'
};
