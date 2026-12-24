/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The replay source (ING-6): publishes the recording M-1 to an MQTT broker as the line did. It is a
 * program of its own and is never started by the backend. Point it at a test broker only; FT-DT
 * never sends anything to the physical line (CON-3).
 * @class
 */
export class ReplayMain {
    static LOG: Logger; public static LOG_$LI$(): Logger { if (ReplayMain.LOG == null) { ReplayMain.LOG = Logger.getLogger(/* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])(ReplayMain)); }  return ReplayMain.LOG; }

    constructor() {
    }

    public static async main(args: string[]) {
        System.exit((await ReplayMain.run(System.getenv())));
    }

    /**
     * Runs the replay and returns the exit code.
     * @param {Map<>} environment
     * @return {number}
     */
    static async run(environment: Map<string, string>): Promise<number> {
        try {
            const config: ReplayConfig = ReplayConfig.from(environment);
            if (!config.enabled()){
                ReplayMain.LOG_$LI$().info("The replay is disabled (REPLAY_ENABLED=false)");
                return 0;
            }
            const messages: IUMLPList<RecordedMessage> = await RecordingReader.read(config.file());
            ReplayMain.LOG_$LI$().info("Starting the replay of " + messages.size() + " messages from " + config.file() + " to " + config.brokerUrl() + ", " + config.repetitions() + " passes");
            const sink: MqttSink = new MqttSink(config.brokerUrl());
            try {
                sink.connect();
                await new Replayer(ReplayClock.system(), sink).replay(messages, config.repetitions());
            } finally {
                sink.close();
            }
            ReplayMain.LOG_$LI$().info("The replay is finished");
            return 0;
        } catch(__e) {
            if(__e != null && (__e["__classes"] && __e["__classes"].indexOf("java.lang.Exception") >= 0) || __e != null && __e instanceof <any>Error) {
                const e: Error = <Error>__e;
                ReplayMain.LOG_$LI$().log(Level.SEVERE, "The replay failed: " + e, e);
                return 1;

            }
            if(__e != null && (__e["__classes"] && __e["__classes"].indexOf("java.lang.InterruptedException") >= 0)) {
                const e: Error = <Error>__e;
                Thread.currentThread().interrupt();
                ReplayMain.LOG_$LI$().warning("The replay was interrupted");
                return 1;

            }
        }
    }
}
ReplayMain["__class"] = "ftdt.replay.ReplayMain";




import { ReplayClock } from 'ftdt/replay/ReplayClock';


import { Replayer } from 'ftdt/replay/Replayer';


import { MqttSink } from 'ftdt/replay/MqttSink';


import { RecordingReader } from 'ftdt/replay/RecordingReader';


import { RecordedMessage } from 'ftdt/replay/RecordedMessage';


import { ReplayConfig } from 'ftdt/replay/ReplayConfig';


ReplayMain.main(null);
