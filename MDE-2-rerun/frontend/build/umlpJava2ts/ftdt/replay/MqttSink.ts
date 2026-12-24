/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * Publishes replayed messages to the broker with QoS 1 without waiting for each acknowledgement, so
 * that the spacing does not depend on the network. Unacknowledged messages survive a reconnect.
 * @class
 */
export class MqttSink implements MessageSink {
    static LOG: Logger; public static LOG_$LI$(): Logger { if (MqttSink.LOG == null) { MqttSink.LOG = Logger.getLogger(/* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])(MqttSink)); }  return MqttSink.LOG; }

    static CLIENT_ID: string = "ftdt-replay";

    static QOS: number = 1;

    static MAX_IN_FLIGHT: number = 1000;

    static RETRY_CONNECT_MS: number = 5000;

    /*private*/ brokerUrl: string;

    /*private*/ client: MqttAsyncClient;

    /*private*/ connectionWasLost: AtomicBoolean;

    constructor(brokerUrl: string) {
        if (this.brokerUrl === undefined) { this.brokerUrl = null; }
        if (this.client === undefined) { this.client = null; }
        this.connectionWasLost = new AtomicBoolean();
        this.brokerUrl = brokerUrl;
        this.client = new MqttAsyncClient(brokerUrl, MqttSink.CLIENT_ID, new MemoryPersistence());
        this.client.setCallback(new MqttSink.MqttSink$0(this));
    }

    /**
     * Connects, waiting for the broker as long as necessary.
     */
    connect() {
        const options: MqttConnectOptions = new MqttConnectOptions();
        options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
        options.setCleanSession(false);
        options.setAutomaticReconnect(true);
        options.setMaxReconnectDelay(MqttSink.RETRY_CONNECT_MS);
        options.setMaxInflight(MqttSink.MAX_IN_FLIGHT);
        options.setConnectionTimeout(5);
        while((true)) {{
            try {
                this.client.connect(options).waitForCompletion();
                return;
            } catch(e) {
                MqttSink.LOG_$LI$().warning("Cannot reach " + this.brokerUrl + " (" + e + "), retrying in " + (MqttSink.RETRY_CONNECT_MS / 1000|0) + " s");
                Thread.sleep(MqttSink.RETRY_CONNECT_MS);
            }
        }};
    }

    /**
     * 
     * @param {RecordedMessage} message
     * @return {boolean}
     */
    public publish(message: RecordedMessage): boolean {
        const payload: number[] = /* getBytes */(message.payload()).split('').map(s => s.charCodeAt(0));
        let interrupted: boolean = false;
        while((true)) {{
            interrupted = this.connectionWasLost.getAndSet(false) || interrupted;
            if (!this.client.isConnected()){
                interrupted = true;
                Thread.sleep(100);
                continue;
            }
            if (interrupted && !this.awaitAcknowledgements()){
                continue;
            }
            try {
                this.client.publish(message.topic(), payload, MqttSink.QOS, message.retain());
                return interrupted;
            } catch(e) {
                if (e.getReasonCode() === MqttException.REASON_CODE_MAX_INFLIGHT){
                    Thread.sleep(5);
                } else {
                    MqttSink.LOG_$LI$().warning("Publishing failed, trying again: " + e);
                    interrupted = true;
                    Thread.sleep(500);
                }
            }
        }};
    }

    /**
     * Waits until the broker acknowledged everything sent so far, so that resent messages stay ahead of
     * new ones.
     * 
     * @return {boolean} false if the connection was lost while waiting
     * @private
     */
    /*private*/ awaitAcknowledgements(): boolean {
        while((this.client.getPendingDeliveryTokens().length > 0)) {{
            if (!this.client.isConnected()){
                return false;
            }
            Thread.sleep(10);
        }};
        return true;
    }

    /**
     * Delivers what is still unacknowledged and disconnects.
     */
    public close() {
        try {
            if (this.client.isConnected()){
                this.awaitAcknowledgements();
                this.client.disconnect().waitForCompletion();
            }
        } catch(e) {
            Thread.currentThread().interrupt();
        } finally {
            this.client.close(true);
        }
    }
}
MqttSink["__class"] = "ftdt.replay.MqttSink";
MqttSink["__interfaces"] = ["ftdt.replay.MessageSink"];



export namespace MqttSink {

    export class MqttSink$0 implements MqttCallbackExtended {
        public __parent: any;
        /**
         * 
         * @param {boolean} reconnect
         * @param {string} serverUri
         */
        public connectComplete(reconnect: boolean, serverUri: string) {
            MqttSink.LOG_$LI$().info((reconnect ? "Reconnected to " : "Connected to ") + serverUri);
        }

        /**
         * 
         * @param {Error} cause
         */
        public connectionLost(cause: Error) {
            this.__parent.connectionWasLost.set(true);
            MqttSink.LOG_$LI$().log(Level.WARNING, "Connection to " + this.__parent.brokerUrl + " lost: " + cause);
        }

        /**
         * 
         * @param {string} topic
         * @param {MqttMessage} message
         */
        public messageArrived(topic: string, message: MqttMessage) {
        }

        /**
         * 
         * @param {*} token
         */
        public deliveryComplete(token: IMqttDeliveryToken) {
        }

        constructor(__parent: any) {
            this.__parent = __parent;
        }
    }
    MqttSink$0["__interfaces"] = ["org.eclipse.paho.client.mqttv3.MqttCallback","org.eclipse.paho.client.mqttv3.MqttCallbackExtended"];


}




import { RecordedMessage } from 'ftdt/replay/RecordedMessage';


import { MessageSink } from 'ftdt/replay/MessageSink';

