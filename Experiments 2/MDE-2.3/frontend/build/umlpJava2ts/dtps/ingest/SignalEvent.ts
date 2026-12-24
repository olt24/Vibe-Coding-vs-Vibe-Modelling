/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * An accepted message of a registered machine.
 * 
 * @param {string} machineTopic the topic of the monitored machine
 * @param {number} arrivalNanos {@link System#nanoTime()} when the message arrived
 * @param {string} signal
 * @param {*} value
 * @class
 */
export class SignalEvent {
    /*private*/ __machineTopic: string;

    /*private*/ __signal: string;

    /*private*/ __value: SignalValue;

    /*private*/ __arrivalNanos: number;

    constructor() {
        if (this.__machineTopic === undefined) { this.__machineTopic = null; }
        if (this.__signal === undefined) { this.__signal = null; }
        if (this.__value === undefined) { this.__value = null; }
        if (this.__arrivalNanos === undefined) { this.__arrivalNanos = 0; }
    }
}
SignalEvent["__class"] = "dtps.ingest.SignalEvent";




import { SignalValue } from 'dtps/ingest/SignalValue';

