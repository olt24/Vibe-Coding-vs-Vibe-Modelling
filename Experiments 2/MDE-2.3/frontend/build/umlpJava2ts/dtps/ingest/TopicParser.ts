/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Arrays } from '@umlp/commonj2ts';

/**
 * The topic rules of ING-4 (SRS).
 * @class
 */
export class TopicParser {
    static EVENTS: string = "events";

    static MEASUREMENTS: string = "measurements";

    static MIN_SEGMENTS: number = 5;

    constructor() {
    }

    /**
     * Empty for topics that DTPS ignores.
     * @param {string} topic
     * @return {Optional}
     */
    public static parse(topic: string): (MachineSignal | null) {
        const segments: string[] = StringHelper.split(topic, "/", -1);
        if (segments.length < TopicParser.MIN_SEGMENTS || (segments[2] === TopicParser.EVENTS) || !((segments[4] === TopicParser.EVENTS) || (segments[4] === TopicParser.MEASUREMENTS))){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })((() => { let __o : any = new TopicParser.MachineSignal(StringHelper.join("/", Arrays.copyOf(segments, 4)), segments[segments.length - 1]); __o.__delegate = new TopicParser.MachineSignal(StringHelper.join("/", Arrays.copyOf(segments, 4)), segments[segments.length - 1]); return __o; })());
    }
}
TopicParser["__class"] = "dtps.ingest.TopicParser";


export namespace TopicParser {

    /**
     * @param {string} machineTopic segments 1 to 4, which identify the machine
     * @param {string} signal       the last segment
     * @class
     */
    export class MachineSignal {
        public __parent: any;
        __machineTopic: string;

        __signal: string;

        constructor(__parent: any) {
            this.__parent = __parent;
            if (this.__machineTopic === undefined) { this.__machineTopic = null; }
            if (this.__signal === undefined) { this.__signal = null; }
        }
    }
    MachineSignal["__class"] = "dtps.ingest.TopicParser.MachineSignal";

}



