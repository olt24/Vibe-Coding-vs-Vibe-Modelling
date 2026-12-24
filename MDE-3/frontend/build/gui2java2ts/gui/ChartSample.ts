/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * One point of an activity chart, independent of where it comes from: the live activity samples
 * and the simulated samples are different domain classes, and the chart code reads both through
 * this neutral class. Plain and immutable.
 * @param {number} id
 * @param {Date} timestamp
 * @param {boolean} running
 * @class
 */
export class ChartSample {
    /*private*/ __id: number;

    /*private*/ __timestamp: Date;

    /*private*/ __running: boolean;

    public constructor(id: number, timestamp: Date, running: boolean) {
        if (this.__id === undefined) { this.__id = 0; }
        if (this.__timestamp === undefined) { this.__timestamp = null; }
        if (this.__running === undefined) { this.__running = false; }
        this.__id = id;
        this.__timestamp = timestamp;
        this.__running = running;
    }

    /**
     * The id of the sample object; ids grow with creation, so they order the samples.
     * @return {number}
     */
    public id(): number {
        return this.__id;
    }

    public timestamp(): Date {
        return this.__timestamp;
    }

    /**
     * Whether the machine was RUNNING when the sample was written.
     * @return {boolean}
     */
    public running(): boolean {
        return this.__running;
    }
}
ChartSample["__class"] = "gui.ChartSample";



