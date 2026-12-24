/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';

/**
 * Sends a recording with its recorded spacing. Every message has an absolute due time, so delays do
 * not add up. The gap of the first line precedes the recording and is not waited; between two passes
 * no time is waited.
 * @param {*} clock
 * @param {*} sink
 * @class
 */
export class Replayer {
    static LOG: Logger; public static LOG_$LI$(): Logger { if (Replayer.LOG == null) { Replayer.LOG = Logger.getLogger(/* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])(Replayer)); }  return Replayer.LOG; }

    /*private*/ clock: ReplayClock;

    /*private*/ sink: MessageSink;

    public constructor(clock: ReplayClock, sink: MessageSink) {
        if (this.clock === undefined) { this.clock = null; }
        if (this.sink === undefined) { this.sink = null; }
        this.clock = clock;
        this.sink = sink;
    }

    public async replay(messages: IUMLPList<RecordedMessage>, repetitions: number) {
        let due: number = this.clock.nanoTime();
        for(let pass: number = 1; pass <= repetitions; pass++) {{
            Replayer.LOG_$LI$().info("Starting pass " + pass + " of " + repetitions);
            let first: boolean = true;
            for await(let message of (await messages)) {
                                {
                    if (!first){
                        due += message.gapNanos();
                    }
                    first = false;
                    this.clock.sleepUntil(due);
                    if (this.sink.publish(message)){
                        due = this.clock.nanoTime();
                    }
                }
            }
        };}
    }
}
Replayer["__class"] = "ftdt.replay.Replayer";




import { RecordedMessage } from 'ftdt/replay/RecordedMessage';


import { MessageSink } from 'ftdt/replay/MessageSink';


import { ReplayClock } from 'ftdt/replay/ReplayClock';

