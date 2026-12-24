import { HeldPackage, SimulatedMachine } from '../live/run.model';
import { MachineName, Twin, TwinState } from '../live/twin.model';
import { summarize, SummaryItem } from './attribute-summary';

/** A machine as a card shows it: wholly the live twin or wholly the simulated one (MON-5). */
export interface ShownMachine {
  readonly machineName: MachineName;
  readonly state: TwinState;
  readonly summary: readonly SummaryItem[];
}

export function liveMachine(twin: Twin): ShownMachine {
  return { machineName: twin.machineName, state: twin.state, summary: summarize(twin) };
}

/** A simulated twin has no attributes of SRS Table 3.1, so its card shows these (PLAN.md I-8). */
export function simulatedMachine(machine: SimulatedMachine): ShownMachine {
  return {
    machineName: machine.machineName,
    state: machine.state,
    summary: [
      { label: 'State name', value: machine.stateName },
      { label: 'Package', value: packageText(machine.heldPackage) },
    ],
  };
}

export function packageText(held: HeldPackage | null): string {
  return held ? `${held.id} (${held.colour})` : 'none';
}
