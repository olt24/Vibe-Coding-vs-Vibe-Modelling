/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * @param {string[]} machineTopics topics of the registered machines
 * @param {*} handler
 * @class
 */
export class IngestionPipeline {
    static LOG: Logger; public static LOG_$LI$(): Logger { if (IngestionPipeline.LOG == null) { IngestionPipeline.LOG = LoggerFactory.getLogger(IngestionPipeline); }  return IngestionPipeline.LOG; }

    /*private*/ machineTopics: Array<string>;

    /*private*/ handler: (p1: SignalEvent) => void;

    /*private*/ queue: BlockingQueue<IngestionPipeline.RawMessage>;

    /*private*/ consumer: Thread;

    public constructor(machineTopics: Array<string>, handler: (p1: SignalEvent) => void) {
        if (this.machineTopics === undefined) { this.machineTopics = null; }
        if (this.handler === undefined) { this.handler = null; }
        this.queue = <any>(new LinkedBlockingQueue<any>());
        if (this.consumer === undefined) { this.consumer = null; }
        this.machineTopics = Set.copyOf<any>(machineTopics);
        this.handler = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(handler));
    }

    public start() {
        if (this.consumer != null){
            return;
        }
        this.consumer = new Thread(() => { return this.consume() }, "line-ingestion");
        this.consumer.setDaemon(true);
        this.consumer.start();
    }

    public stop() {
        if (this.consumer == null){
            return;
        }
        this.consumer.interrupt();
        try {
            this.consumer.join(1000);
        } catch(e) {
            Thread.currentThread().interrupt();
        }
        this.consumer = null;
    }

    /**
     * Takes over a message that has just arrived. Returns at once.
     * @param {string} topic
     * @param {byte[]} payload
     */
    public enqueue(topic: string, payload: number[]) {
        this.queue.add((() => { let __o : any = new IngestionPipeline.RawMessage(topic, payload, /* nanoTime */(Date.now() * 1000000)); __o.__delegate = new IngestionPipeline.RawMessage(topic, payload, /* nanoTime */(Date.now() * 1000000)); return __o; })());
    }

    public queueLength(): number {
        return this.queue.size();
    }

    consume() {
        while((!Thread.currentThread().isInterrupted())) {{
            let message: IngestionPipeline.RawMessage;
            try {
                message = this.queue.take();
            } catch(e) {
                return;
            }
            try {
                this.handle(message.topic(), message.payload(), message.arrivalNanos());
            } catch(e) {
                IngestionPipeline.LOG_$LI$().error("Could not process the message on \'{}\'", message.topic(), e);
            }
        }};
    }

    /**
     * Handles one message on the calling thread. The consumer thread calls this for each queued message.
     * @param {string} topic
     * @param {byte[]} payload
     * @param {number} arrivalNanos
     */
    public handle(topic: string, payload: number[], arrivalNanos: number) {
        const signal: TopicParser.MachineSignal = (TopicParser.parse(topic) != null ? TopicParser.parse(topic) : null);
        if (signal == null){
            IngestionPipeline.LOG_$LI$().debug("Ignored topic \'{}\'", topic);
            return;
        }
        if (!/* contains */((this.machineTopics).indexOf(<any>(signal.machineTopic())) >= 0)){
            IngestionPipeline.LOG_$LI$().debug("Ignored message of the unregistered machine \'{}\'", signal.machineTopic());
            return;
        }
        const reading: PayloadReader.Reading = PayloadReader.read(signal.signal(), payload);
        if (reading.problem() != null){
            IngestionPipeline.LOG_$LI$().warn("Invalid payload on \'{}\': {}{}", topic, reading.problem(), reading.value() == null ? " - message dropped" : " - execution state unreadable");
        }
        if (reading.value() != null){
            (target => (typeof target === 'function') ? target((() => { let __o : any = new SignalEvent(signal.machineTopic(), signal.signal(), reading.value(), arrivalNanos); __o.__delegate = new SignalEvent(signal.machineTopic(), signal.signal(), reading.value(), arrivalNanos); return __o; })()) : (<any>target).accept((() => { let __o : any = new SignalEvent(signal.machineTopic(), signal.signal(), reading.value(), arrivalNanos); __o.__delegate = new SignalEvent(signal.machineTopic(), signal.signal(), reading.value(), arrivalNanos); return __o; })()))(this.handler);
        }
    }
}
IngestionPipeline["__class"] = "dtps.ingest.IngestionPipeline";


export namespace IngestionPipeline {

    export class RawMessage {
        public __parent: any;
        __topic: string;

        __payload: number[];

        __arrivalNanos: number;

        constructor(__parent: any) {
            this.__parent = __parent;
            if (this.__topic === undefined) { this.__topic = null; }
            if (this.__payload === undefined) { this.__payload = null; }
            if (this.__arrivalNanos === undefined) { this.__arrivalNanos = 0; }
        }
    }
    RawMessage["__class"] = "dtps.ingest.IngestionPipeline.RawMessage";

}




import { PayloadReader } from 'dtps/ingest/PayloadReader';


import { TopicParser } from 'dtps/ingest/TopicParser';


import { SignalEvent } from 'dtps/ingest/SignalEvent';

