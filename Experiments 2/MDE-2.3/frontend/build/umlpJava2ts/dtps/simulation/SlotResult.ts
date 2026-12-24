/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * The results of one slot (SRS Table 4.3).
 * 
 * @param {number} durationSec 0 while the slot runs and for a slot ended by a stop
 * @param {number} consumption whole Wh
 * @param {number} throughput  workpieces per hour of plant time and downtime
 * @param {number} processedPackagesCount
 * @param {number} errorCount
 * @param {number} downtimeMs
 * @param {number} simulatedDurationMs
 * @param {number} realDurationMs
 * @class
 */
export class SlotResult {
    /*private*/ __processedPackagesCount: number;

    /*private*/ __errorCount: number;

    /*private*/ __downtimeMs: number;

    /*private*/ __simulatedDurationMs: number;

    /*private*/ __realDurationMs: number;

    /*private*/ __durationSec: number;

    /*private*/ __consumption: number;

    /*private*/ __throughput: number;

    constructor() {
        if (this.__processedPackagesCount === undefined) { this.__processedPackagesCount = 0; }
        if (this.__errorCount === undefined) { this.__errorCount = 0; }
        if (this.__downtimeMs === undefined) { this.__downtimeMs = 0; }
        if (this.__simulatedDurationMs === undefined) { this.__simulatedDurationMs = 0; }
        if (this.__realDurationMs === undefined) { this.__realDurationMs = 0; }
        if (this.__durationSec === undefined) { this.__durationSec = 0; }
        if (this.__consumption === undefined) { this.__consumption = 0; }
        if (this.__throughput === undefined) { this.__throughput = 0; }
    }
}
SlotResult["__class"] = "dtps.simulation.SlotResult";



