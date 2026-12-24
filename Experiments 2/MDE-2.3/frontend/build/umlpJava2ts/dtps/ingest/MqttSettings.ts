/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The connection settings of {@code application.properties}.
 * @param {URI} url
 * @param {string} clientId
 * @param {string} topicFilter
 * @param {number} reconnectIntervalMs
 * @param {number} reconnectMaxAttempts
 * @class
 */
export class MqttSettings {
    /*private*/ __url: URI;

    /*private*/ __clientId: string;

    /*private*/ __topicFilter: string;

    /*private*/ __reconnectIntervalMs: number;

    /*private*/ __reconnectMaxAttempts: number;

    static DEFAULT_PORT: number = 1883;

    /**
     * @param {*} property looks a property up and returns null if it is not set
     * @return {MqttSettings}
     */
    public static from(property: (p1: string) => string): MqttSettings {
        let url: URI = URI.create(MqttSettings.value(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['apply'] ? funcInst['apply'] : funcInst) .call(funcInst, arg0)})(property)), "dtps.mqtt.url", "tcp://127.0.0.1:1883"));
        MqttSettings.require(("tcp" === url.getScheme()) && url.getHost() != null, "dtps.mqtt.url must look like tcp://host:port, but is \'" + url + "\'");
        if (url.getPort() === -1){
            url = URI.create("tcp://" + url.getHost() + ":" + MqttSettings.DEFAULT_PORT);
        }
        const interval: number = MqttSettings.number(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['apply'] ? funcInst['apply'] : funcInst) .call(funcInst, arg0)})(property)), "dtps.mqtt.reconnect-interval-ms", "5000");
        MqttSettings.require(interval > 0, "dtps.mqtt.reconnect-interval-ms must be positive");
        const attempts: number = MqttSettings.number(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['apply'] ? funcInst['apply'] : funcInst) .call(funcInst, arg0)})(property)), "dtps.mqtt.reconnect-max-attempts", "5");
        MqttSettings.require(attempts >= 0 && attempts <= 2147483647, "dtps.mqtt.reconnect-max-attempts must be at least 0");
        return (() => { let __o : any = new MqttSettings(url, MqttSettings.value(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['apply'] ? funcInst['apply'] : funcInst) .call(funcInst, arg0)})(property)), "dtps.mqtt.client-id", "digitaltwin-monitoring"), MqttSettings.value(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['apply'] ? funcInst['apply'] : funcInst) .call(funcInst, arg0)})(property)), "dtps.mqtt.topic-filter", "PLC/#"), interval, (<number>attempts|0)); __o.__delegate = new MqttSettings(url, MqttSettings.value(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['apply'] ? funcInst['apply'] : funcInst) .call(funcInst, arg0)})(property)), "dtps.mqtt.client-id", "digitaltwin-monitoring"), MqttSettings.value(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['apply'] ? funcInst['apply'] : funcInst) .call(funcInst, arg0)})(property)), "dtps.mqtt.topic-filter", "PLC/#"), interval, (<number>attempts|0)); return __o; })();
    }

    /*private*/ static value(property: (p1: string) => string, key: string, fallback: string): string {
        const value: string = (target => (typeof target === 'function') ? target(key) : (<any>target).apply(key))(property);
        if (value == null){
            return fallback;
        }
        MqttSettings.require(!(value.trim().length === 0), key + " must not be empty");
        return value.trim();
    }

    /*private*/ static number(property: (p1: string) => string, key: string, fallback: string): number {
        const value: string = MqttSettings.value(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['apply'] ? funcInst['apply'] : funcInst) .call(funcInst, arg0)})(property)), key, fallback);
        try {
            return /* parseLong */parseInt(value);
        } catch(e) {
            throw Object.defineProperty(new Error(key + " must be a whole number, but is \'" + value + "\'"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
    }

    /*private*/ static require(condition: boolean, message: string) {
        if (!condition){
            throw Object.defineProperty(new Error(message), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
    }

    constructor() {
        if (this.__url === undefined) { this.__url = null; }
        if (this.__clientId === undefined) { this.__clientId = null; }
        if (this.__topicFilter === undefined) { this.__topicFilter = null; }
        if (this.__reconnectIntervalMs === undefined) { this.__reconnectIntervalMs = 0; }
        if (this.__reconnectMaxAttempts === undefined) { this.__reconnectMaxAttempts = 0; }
    }
}
MqttSettings["__class"] = "dtps.ingest.MqttSettings";



