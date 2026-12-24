/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { BooleanHelper } from '../../javaemul/internal/BooleanHelper';

/**
 * The settings of the replay source, read from environment variables.
 * @param {boolean} enabled
 * @param {*} file
 * @param {string} brokerUrl
 * @param {number} repetitions
 * @class
 */
export class ReplayConfig {
    /*private*/ __enabled: boolean;

    /*private*/ __file: Path;

    /*private*/ __brokerUrl: string;

    /*private*/ __repetitions: number;

    static DEFAULT_FILE: string = "material/simple_process.csv";

    static DEFAULT_BROKER_URL: string = "tcp://localhost:1883";

    static DEFAULT_REPETITIONS: number = 1000000;

    /**
     * Reads {@code REPLAY_ENABLED}, {@code REPLAY_FILE}, {@code MQTT_BROKER_URL} and
     * {@code REPLAY_REPETITIONS}; an unset or empty variable means the default.
     * 
     * @throws IllegalArgumentException if a value is invalid
     * @param {Map<>} environment
     * @return {ReplayConfig}
     */
    public static from(environment: Map<string, string>): ReplayConfig {
        const enabled: string = ReplayConfig.value(environment, "REPLAY_ENABLED", "true");
        if (!/* equalsIgnoreCase */((o1, o2) => o1.toUpperCase() === (o2===null ? o2 : o2.toUpperCase()))(enabled, "true") && !/* equalsIgnoreCase */((o1, o2) => o1.toUpperCase() === (o2===null ? o2 : o2.toUpperCase()))(enabled, "false")){
            throw Object.defineProperty(new Error("REPLAY_ENABLED must be true or false, not " + enabled), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        const file: Path = Path.of(ReplayConfig.value(environment, "REPLAY_FILE", ReplayConfig.DEFAULT_FILE));
        const brokerUrl: string = ReplayConfig.value(environment, "MQTT_BROKER_URL", ReplayConfig.DEFAULT_BROKER_URL);
        if (!BooleanHelper.parseBoolean(enabled)){
            return (() => { let __o : any = new ReplayConfig(false, file, brokerUrl, 0); __o.__delegate = new ReplayConfig(false, file, brokerUrl, 0); return __o; })();
        }
        return (() => { let __o : any = new ReplayConfig(true, file, brokerUrl, ReplayConfig.repetitions(environment)); __o.__delegate = new ReplayConfig(true, file, brokerUrl, ReplayConfig.repetitions(environment)); return __o; })();
    }

    /*private*/ static repetitions(environment: Map<string, string>): number {
        const text: string = ReplayConfig.value(environment, "REPLAY_REPETITIONS", /* toString */(''+(ReplayConfig.DEFAULT_REPETITIONS)));
        try {
            const repetitions: number = /* parseInt */parseInt(text);
            if (repetitions > 0){
                return repetitions;
            }
        } catch(e) {
        }
        throw Object.defineProperty(new Error("REPLAY_REPETITIONS must be a positive integer, not " + text), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
    }

    /*private*/ static value(environment: Map<string, string>, name: string, fallback: string): string {
        const value: string = /* get */environment.get(name);
        return value == null || (value.trim().length === 0) ? fallback : value.trim();
    }

    constructor() {
        if (this.__enabled === undefined) { this.__enabled = false; }
        if (this.__file === undefined) { this.__file = null; }
        if (this.__brokerUrl === undefined) { this.__brokerUrl = null; }
        if (this.__repetitions === undefined) { this.__repetitions = 0; }
    }
}
ReplayConfig["__class"] = "ftdt.replay.ReplayConfig";



