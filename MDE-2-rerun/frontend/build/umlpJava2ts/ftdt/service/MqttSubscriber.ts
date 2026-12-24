/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * Receives the messages of the line from the MQTT broker and hands them to message processing, in
 * the callback thread and therefore in arrival order. It only listens: nothing is ever sent to the
 * broker's topics (CON-3).
 * @param {MessageProcessor} processor
 * @param {string} brokerUrl
 * @class
 */
export class MqttSubscriber {
    static LOG: Logger; public static LOG_$LI$(): Logger { if (MqttSubscriber.LOG == null) { MqttSubscriber.LOG = Logger.getLogger(/* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])(MqttSubscriber)); }  return MqttSubscriber.LOG; }

    static CLIENT_ID: string = "ftdt-backend";

    static TOPIC_FILTER: string = "PLC/#";

    static QOS: number = 1;

    static RETRY_SECONDS: number = 5;

    static MAX_RECONNECT_DELAY_MS: number = 4000;

    /*private*/ handler: MqttSubscriber.Handler;

    /*private*/ brokerUrl: string;

    /*private*/ client: MqttAsyncClient;

    /*private*/ keeper: ScheduledExecutorService;

    /*private*/ everConnected: boolean;

    /*private*/ subscribed: boolean;

    /*private*/ failureReported: boolean;

    /*private*/ processed: number;

    /*private*/ ignored: number;

    public constructor(processor?: any, brokerUrl?: any) {
        if (((processor != null && processor instanceof <any>MessageProcessor) || processor === null) && ((typeof brokerUrl === 'string') || brokerUrl === null)) {
            let __args = arguments;
            {
                let __args = arguments;
                let handler: any = ((topic,payload,arrival) => { return processor.process(topic,payload,arrival) });
                if (this.handler === undefined) { this.handler = null; } 
                if (this.brokerUrl === undefined) { this.brokerUrl = null; } 
                if (this.client === undefined) { this.client = null; } 
                if (this.keeper === undefined) { this.keeper = null; } 
                if (this.everConnected === undefined) { this.everConnected = false; } 
                if (this.subscribed === undefined) { this.subscribed = false; } 
                if (this.failureReported === undefined) { this.failureReported = false; } 
                if (this.processed === undefined) { this.processed = 0; } 
                if (this.ignored === undefined) { this.ignored = 0; } 
                this.handler = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (topic, payload, arrival) =>  (funcInst['handle'] ? funcInst['handle'] : funcInst) .call(funcInst, topic, payload, arrival)})(handler));
                this.brokerUrl = brokerUrl;
            }
        } else if (((typeof processor === 'function' && (<any>processor).length === 3) || processor === null) && ((typeof brokerUrl === 'string') || brokerUrl === null)) {
            let __args = arguments;
            let handler: any = __args[0];
            if (this.handler === undefined) { this.handler = null; } 
            if (this.brokerUrl === undefined) { this.brokerUrl = null; } 
            if (this.client === undefined) { this.client = null; } 
            if (this.keeper === undefined) { this.keeper = null; } 
            if (this.everConnected === undefined) { this.everConnected = false; } 
            if (this.subscribed === undefined) { this.subscribed = false; } 
            if (this.failureReported === undefined) { this.failureReported = false; } 
            if (this.processed === undefined) { this.processed = 0; } 
            if (this.ignored === undefined) { this.ignored = 0; } 
            this.handler = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (topic, payload, arrival) =>  (funcInst['handle'] ? funcInst['handle'] : funcInst) .call(funcInst, topic, payload, arrival)})(handler));
            this.brokerUrl = brokerUrl;
        } else throw new Error('invalid overload');
    }

    /**
     * Starts listening; {@link LiveTwinSync} calls this once the application is ready and the twin
     * values are resumed. Returns at once; the connection is established and kept in the background.
     */
    public start() {
        if (this.client != null){
            return;
        }
        try {
            this.client = new MqttAsyncClient(this.brokerUrl, MqttSubscriber.CLIENT_ID, new MemoryPersistence());
        } catch(e) {
            MqttSubscriber.LOG_$LI$().log(Level.SEVERE, "No messages are received: unusable MQTT_BROKER_URL " + this.brokerUrl, e);
            return;
        }
        this.client.setCallback(new MqttSubscriber.Callback(this));
        this.keeper = Executors.newSingleThreadScheduledExecutor({ newThread: (task) => {
            const thread: Thread = new Thread(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return () =>  (funcInst['run'] ? funcInst['run'] : funcInst) .call(funcInst)})(task)), "mqtt-keeper");
            thread.setDaemon(true);
            return thread;
        } });
        this.keeper.scheduleWithFixedDelay(() => { return this.keepListening() }, 0, MqttSubscriber.RETRY_SECONDS, TimeUnit.SECONDS);
    }

    /**
     * Establishes the first connection and renews a failed subscription. Connections lost later are
     * re-established by the client itself.
     * @private
     */
    keepListening() {
        try {
            if (!this.everConnected && !this.client.isConnected()){
                this.client.connect(MqttSubscriber.options()).waitForCompletion();
            } else if (this.client.isConnected() && !this.subscribed){
                this.subscribe();
            }
        } catch(e) {
            const level: Level = this.failureReported ? Level.FINE : Level.WARNING;
            this.failureReported = true;
            MqttSubscriber.LOG_$LI$().log(level, "Cannot reach the MQTT broker " + this.brokerUrl + " (" + e + "), trying again every " + MqttSubscriber.RETRY_SECONDS + " s");
        }
    }

    static options(): MqttConnectOptions {
        const options: MqttConnectOptions = new MqttConnectOptions();
        options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
        options.setCleanSession(false);
        options.setAutomaticReconnect(true);
        options.setMaxReconnectDelay(MqttSubscriber.MAX_RECONNECT_DELAY_MS);
        options.setConnectionTimeout(MqttSubscriber.RETRY_SECONDS);
        return options;
    }

    subscribe() {
        try {
            this.client.subscribe(MqttSubscriber.TOPIC_FILTER, MqttSubscriber.QOS, null, new MqttSubscriber.MqttSubscriber$0(this));
        } catch(e) {
            MqttSubscriber.LOG_$LI$().warning("Could not subscribe to " + MqttSubscriber.TOPIC_FILTER + ": " + e);
        }
    }

    /**
     * Handles one message; a failure never reaches the client, which would drop the connection.
     * @param {string} topic
     * @param {byte[]} payload
     */
    receive(topic: string, payload: number[]) {
        let result: MessageProcessor.Result = MessageProcessor.Result.IGNORED;
        try {
            result = this.handler(topic, String.fromCharCode.apply(null, payload), ((() => { 
  const now = new Date(); 
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds())); 
})())
);
        } catch(e) {
            MqttSubscriber.LOG_$LI$().log(Level.WARNING, "Processing a message on topic " + topic + " failed", e);
        }
        this.count(result);
    }

    count(result: MessageProcessor.Result) {
        if (result === MessageProcessor.Result.ACCEPTED){
            this.processed++;
        } else {
            this.ignored++;
        }
    }

    counts(): MqttSubscriber.Counts {
        return (() => { let __o : any = new MqttSubscriber.Counts(this.processed, this.ignored); __o.__delegate = new MqttSubscriber.Counts(this.processed, this.ignored); return __o; })();
    }

    isListening(): boolean {
        return this.subscribed && this.client != null && this.client.isConnected();
    }

    public logCounts() {
        try {
            const counts: MqttSubscriber.Counts = this.counts();
            MqttSubscriber.LOG_$LI$().info("MQTT messages: processed=" + counts.processed() + " ignored=" + counts.ignored() + " total=" + counts.total());
        } catch(e) {
            MqttSubscriber.LOG_$LI$().log(Level.WARNING, "Could not log the message counts", e);
        }
    }

    /**
     * Disconnects. The broker keeps the session, as the client asked for a persistent one.
     */
    public stop() {
        let current: MqttAsyncClient;
        {
            current = this.client;
            if (this.keeper != null){
                this.keeper.shutdownNow();
            }
        };
        if (current == null){
            return;
        }
        try {
            if (current.isConnected()){
                current.disconnect().waitForCompletion(2000);
            } else {
                current.disconnectForcibly(0, 1000);
            }
        } catch(e) {
            MqttSubscriber.LOG_$LI$().fine("Disconnecting failed: " + e);
        }
        try {
            current.close(true);
        } catch(e) {
            MqttSubscriber.LOG_$LI$().fine("Closing the MQTT client failed: " + e);
        }
    }
}
MqttSubscriber["__class"] = "ftdt.service.MqttSubscriber";


export namespace MqttSubscriber {

    /**
     * What is done with a received message.
     * @class
     */
    export interface Handler {
        (topic: string, payload: string, arrival: Date): MessageProcessor.Result;
    }

    /**
     * Numbers of received messages.
     * @class
     */
    export class Counts {
        public __parent: any;
        __processed: number;

        __ignored: number;

        total(): number {
            return this.__processed + this.__ignored;
        }

        constructor(__parent: any) {
            this.__parent = __parent;
            if (this.__processed === undefined) { this.__processed = 0; }
            if (this.__ignored === undefined) { this.__ignored = 0; }
        }
    }
    Counts["__class"] = "ftdt.service.MqttSubscriber.Counts";


    export class Callback implements MqttCallbackExtended {
        public __parent: any;
        /**
         * 
         * @param {boolean} reconnect
         * @param {string} serverUri
         */
        public connectComplete(reconnect: boolean, serverUri: string) {
            this.__parent.everConnected = true;
            this.__parent.failureReported = false;
            this.__parent.subscribed = false;
            MqttSubscriber.LOG_$LI$().info((reconnect ? "MQTT broker reconnected: " : "MQTT broker connected: ") + serverUri);
            this.__parent.subscribe();
        }

        /**
         * 
         * @param {Error} cause
         */
        public connectionLost(cause: Error) {
            this.__parent.subscribed = false;
            MqttSubscriber.LOG_$LI$().warning("MQTT broker connection lost: " + this.__parent.brokerUrl + " (" + cause + ")");
        }

        /**
         * 
         * @param {string} topic
         * @param {MqttMessage} message
         */
        public messageArrived(topic: string, message: MqttMessage) {
            this.__parent.receive(topic, message.getPayload());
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
    Callback["__class"] = "ftdt.service.MqttSubscriber.Callback";
    Callback["__interfaces"] = ["org.eclipse.paho.client.mqttv3.MqttCallback","org.eclipse.paho.client.mqttv3.MqttCallbackExtended"];



    export class MqttSubscriber$0 implements IMqttActionListener {
        public __parent: any;
        /**
         * 
         * @param {*} token
         */
        public onSuccess(token: IMqttToken) {
            this.__parent.subscribed = true;
            MqttSubscriber.LOG_$LI$().info("Subscribed to " + MqttSubscriber.TOPIC_FILTER);
        }

        /**
         * 
         * @param {*} token
         * @param {Error} cause
         */
        public onFailure(token: IMqttToken, cause: Error) {
            MqttSubscriber.LOG_$LI$().warning("Could not subscribe to " + MqttSubscriber.TOPIC_FILTER + ": " + cause);
        }

        constructor(__parent: any) {
            this.__parent = __parent;
        }
    }
    MqttSubscriber$0["__interfaces"] = ["org.eclipse.paho.client.mqttv3.IMqttActionListener"];


}




import { MessageProcessor } from 'ftdt/ingest/MessageProcessor';

