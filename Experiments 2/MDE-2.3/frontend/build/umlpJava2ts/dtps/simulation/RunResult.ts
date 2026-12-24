/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The results of a run as a whole (SRS Table 4.3).
 * 
 * @param {string} failureReason empty unless the run failed
 * @param {number} countMachines the number of slots of the run; once it has ended, of the slots that started
 * @param {number} durationSec   whole seconds of real time since the start, at least 1 once ended
 * @param {RunStatus} status
 * @param {number} totalConsumption
 * @param {number} avgConsumption
 * @class
 */
export class RunResult {
    /*private*/ __status: RunStatus;

    /*private*/ __failureReason: string;

    /*private*/ __totalConsumption: number;

    /*private*/ __countMachines: number;

    /*private*/ __avgConsumption: number;

    /*private*/ __durationSec: number;

    constructor() {
        if (this.__status === undefined) { this.__status = null; }
        if (this.__failureReason === undefined) { this.__failureReason = null; }
        if (this.__totalConsumption === undefined) { this.__totalConsumption = 0; }
        if (this.__countMachines === undefined) { this.__countMachines = 0; }
        if (this.__avgConsumption === undefined) { this.__avgConsumption = 0; }
        if (this.__durationSec === undefined) { this.__durationSec = 0; }
    }
}
RunResult["__class"] = "dtps.simulation.RunResult";




import { RunStatus } from 'dtps/simulation/RunStatus';

