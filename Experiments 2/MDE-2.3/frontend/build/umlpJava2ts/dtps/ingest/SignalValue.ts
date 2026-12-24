/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The typed content of an accepted message.
 * @class
 */
export interface SignalValue {}

export namespace SignalValue {

    export class BooleanValue implements SignalValue {
        __value: boolean;

        constructor() {
            if (this.__value === undefined) { this.__value = false; }
        }
    }
    BooleanValue["__class"] = "dtps.ingest.SignalValue.BooleanValue";
    BooleanValue["__interfaces"] = ["dtps.ingest.SignalValue"];



    export class IntegerValue implements SignalValue {
        __value: number;

        constructor() {
            if (this.__value === undefined) { this.__value = 0; }
        }
    }
    IntegerValue["__class"] = "dtps.ingest.SignalValue.IntegerValue";
    IntegerValue["__interfaces"] = ["dtps.ingest.SignalValue"];



    /**
     * Content of a {@code machine_feedback} event.
     * @param {string} jsonType
     * @param {string} status
     * @param {string} info
     * @class
     */
    export class FeedbackValue implements SignalValue {
        __jsonType: string;

        __status: string;

        __info: string;

        constructor() {
            if (this.__jsonType === undefined) { this.__jsonType = null; }
            if (this.__status === undefined) { this.__status = null; }
            if (this.__info === undefined) { this.__info = null; }
        }
    }
    FeedbackValue["__class"] = "dtps.ingest.SignalValue.FeedbackValue";
    FeedbackValue["__interfaces"] = ["dtps.ingest.SignalValue"];



    /**
     * An {@code isExecuting} message without a usable boolean.
     * @class
     */
    export class UnreadableExecution implements SignalValue {
        constructor() {
        }
    }
    UnreadableExecution["__class"] = "dtps.ingest.SignalValue.UnreadableExecution";
    UnreadableExecution["__interfaces"] = ["dtps.ingest.SignalValue"];



    /**
     * A signal that SRS Table 3.1 does not list. It is counted, its content is not interpreted.
     * @class
     */
    export class OtherValue implements SignalValue {
        constructor() {
        }
    }
    OtherValue["__class"] = "dtps.ingest.SignalValue.OtherValue";
    OtherValue["__interfaces"] = ["dtps.ingest.SignalValue"];


}



