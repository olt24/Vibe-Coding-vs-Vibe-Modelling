/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The seed must be a whole number from 1 to 2147483646, else the generator stands still.
 * @param {number} seed
 * @class
 */
export class TimelineRandom {
    public static MULTIPLIER: number = 48271;

    public static MODULUS: number = 2147483647;

    /*private*/ state: number;

    public constructor(seed: number) {
        if (this.state === undefined) { this.state = 0; }
        this.state = seed;
    }

    /**
     * The next state, which is the drawn number.
     * @return {number}
     */
    public next(): number {
        this.state = (this.state * TimelineRandom.MULTIPLIER) % TimelineRandom.MODULUS;
        return this.state;
    }
}
TimelineRandom["__class"] = "gui.logic.TimelineRandom";



