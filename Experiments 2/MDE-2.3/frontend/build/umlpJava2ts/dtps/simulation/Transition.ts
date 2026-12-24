/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * One step of a slot's process: after the duration in plant ms the slot enters the state, and the effect
 * is applied to its internal attributes.
 * @param {ProcessState} state
 * @param {number} durationMs
 * @param {*} effect
 * @class
 */
export class Transition {
    /*private*/ __state: ProcessState;

    /*private*/ __durationMs: number;

    /*private*/ __effect: (p1: SlotInternals) => void;

    constructor() {
        if (this.__state === undefined) { this.__state = null; }
        if (this.__durationMs === undefined) { this.__durationMs = 0; }
        if (this.__effect === undefined) { this.__effect = null; }
    }
}
Transition["__class"] = "dtps.simulation.Transition";




import { SlotInternals } from 'dtps/simulation/SlotInternals';


import { ProcessState } from 'dtps/simulation/ProcessState';

