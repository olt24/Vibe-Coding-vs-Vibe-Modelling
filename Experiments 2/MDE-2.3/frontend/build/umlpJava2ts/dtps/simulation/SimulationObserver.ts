/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * What a run reports. All methods are called on the thread of the run and should return quickly, since the
 * run waits for them.
 * @class
 */
export interface SimulationObserver {
    slotStarted(slot: SlotType, result: SlotResult);

    /**
     * The slot has entered a state; the internal attributes are a copy.
     * @param {SlotType} slot
     * @param {ProcessState} state
     * @param {SlotInternals} internals
     */
    stateEntered(slot: SlotType, state: ProcessState, internals: SlotInternals);

    logged(slot: SlotType, line: string, log: ActionLog);

    resultChanged(slot: SlotType, result: SlotResult);

    slotEnded(slot: SlotType, result: SlotResult);

    runEnded(result: RunResult);
}



import { RunResult } from 'dtps/simulation/RunResult';


import { ActionLog } from 'dtps/simulation/ActionLog';


import { SlotInternals } from 'dtps/simulation/SlotInternals';


import { ProcessState } from 'dtps/simulation/ProcessState';


import { SlotResult } from 'dtps/simulation/SlotResult';


import { SlotType } from 'dtps/simulation/SlotType';

