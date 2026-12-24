/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * One line of the recording (SRS 1.4).
 * 
 * @param {string} topic the recorded topic
 * @param {string} payload the recorded payload, unchanged
 * @param {number} qos the recorded quality of service
 * @param {boolean} retain the recorded retain flag
 * @param {number} receiveTime the recorded receive time in Unix seconds
 * @param {number} gapSeconds seconds since the previous message
 * @class
 */
export class RecordedMessage {
    /*private*/ __topic: string;

    /*private*/ __payload: string;

    /*private*/ __qos: number;

    /*private*/ __retain: boolean;

    /*private*/ __receiveTime: number;

    /*private*/ __gapSeconds: number;

    /**
     * The gap since the previous message in nanoseconds.
     * @return {number}
     */
    public gapNanos(): number {
        return Math.round(this.__gapSeconds * 1000000000);
    }

    constructor() {
        if (this.__topic === undefined) { this.__topic = null; }
        if (this.__payload === undefined) { this.__payload = null; }
        if (this.__qos === undefined) { this.__qos = 0; }
        if (this.__retain === undefined) { this.__retain = false; }
        if (this.__receiveTime === undefined) { this.__receiveTime = 0; }
        if (this.__gapSeconds === undefined) { this.__gapSeconds = 0; }
    }
}
RecordedMessage["__class"] = "ftdt.replay.RecordedMessage";



