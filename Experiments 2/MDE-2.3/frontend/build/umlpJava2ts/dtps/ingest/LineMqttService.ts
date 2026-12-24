/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MqttService } from '@umlp/commonj2ts';
import { MqttClientState } from 'com/hivemq/client/mqtt/MqttClientState';

/**
 * Receives the messages of the production line. It only ever subscribes.
 * 
 * <p>Uses the HiveMQ client of MontiGem's {@link MqttService}. The inherited {@code connect} is not
 * used, because it fixes port, topic filter and client ID and does not reconnect.
 * @param {MqttSettings} settings
 * @param {IngestionPipeline} pipeline
 * @class
 * @extends MqttService
 */
export class LineMqttService extends MqttService {
    static LOG: Logger; public static LOG_$LI$(): Logger { if (LineMqttService.LOG == null) { LineMqttService.LOG = LoggerFactory.getLogger(LineMqttService); }  return LineMqttService.LOG; }

    /*private*/ settings: MqttSettings;

    /*private*/ pipeline: IngestionPipeline;

    /*private*/ policy: ReconnectPolicy;

    /*private*/ confirmedSubscriptions: Semaphore;

    /*private*/ __givenUp: Promise<void>;

    /*private*/ stopping: boolean;

    public constructor(settings: MqttSettings, pipeline: IngestionPipeline) {
        super();
        if (this.settings === undefined) { this.settings = null; }
        if (this.pipeline === undefined) { this.pipeline = null; }
        if (this.policy === undefined) { this.policy = null; }
        this.confirmedSubscriptions = new Semaphore(0);
        this.__givenUp = <any>(new CompletableFuture<any>());
        if (this.stopping === undefined) { this.stopping = false; }
        this.settings = settings;
        this.pipeline = pipeline;
        this.policy = new ReconnectPolicy(settings.reconnectMaxAttempts());
    }

    /**
     * Starts processing and connects in the background.
     */
    public start() {
        this.pipeline.start();
        this.client = Mqtt5Client.builder().identifier(this.settings.clientId()).serverHost(this.settings.url().getHost()).serverPort(this.settings.url().getPort()).addConnectedListener((context) => this.onConnected()).addDisconnectedListener((context) => { return this.onDisconnected(context) }).buildBlocking();
        LineMqttService.LOG_$LI$().info("Connecting to the broker {} as \'{}\'", this.settings.url(), this.settings.clientId());
        this.client.toAsync().connect();
    }

    public stop() {
        this.stopping = true;
        if (this.client != null && MqttClientState["_$wrappers"][this.client.getState()].isConnected()){
            this.client.toAsync().disconnect();
        }
        this.pipeline.stop();
    }

    /**
     * Waits for the next confirmed subscription; there is one per successful connection.
     * @param {number} timeout
     * @param {TimeUnit} unit
     * @return {boolean}
     */
    awaitSubscription(timeout: number, unit: TimeUnit): boolean {
        return this.confirmedSubscriptions.tryAcquire(timeout, unit);
    }

    /**
     * Completes when no reconnect attempt is left.
     * @return {Promise<any>}
     */
    givenUp(): Promise<void> {
        return this.__givenUp;
    }

    /*private*/ onConnected() {
        if (this.stopping){
            this.client.toAsync().disconnect();
            return;
        }
        this.policy.connected();
        LineMqttService.LOG_$LI$().info("Connected to the broker {}", this.settings.url());
        /* whenComplete */(this.client.toAsync().subscribeWith().topicFilter(this.settings.topicFilter()).callback((message) => this.pipeline.enqueue(message.getTopic().toString(), message.getPayloadAsBytes())).send()).then((res) => { ((acknowledgement, error) => {
            if (error != null){
                LineMqttService.LOG_$LI$().error("Could not subscribe to \'{}\'", this.settings.topicFilter(), error);
            } else {
                LineMqttService.LOG_$LI$().info("Subscribed to \'{}\'", this.settings.topicFilter());
                this.confirmedSubscriptions.release();
            }
        })(res, null); return res; }, (err) => { ((acknowledgement, error) => {
            if (error != null){
                LineMqttService.LOG_$LI$().error("Could not subscribe to \'{}\'", this.settings.topicFilter(), error);
            } else {
                LineMqttService.LOG_$LI$().info("Subscribed to \'{}\'", this.settings.topicFilter());
                this.confirmedSubscriptions.release();
            }
        })(null, err); throw err; });
    }

    /*private*/ onDisconnected(context: MqttClientDisconnectedContext) {
        if (this.stopping || context.getSource() === MqttDisconnectSource.USER){
            context.getReconnector().reconnect(false);
            return;
        }
        const attempt: OptionalInt = this.policy.nextAttempt();
        if (attempt.isPresent()){
            LineMqttService.LOG_$LI$().warn("No connection to the broker {} ({}). Reconnect attempt {} of {} in {} ms", this.settings.url(), context.getCause().message, attempt.getAsInt(), this.settings.reconnectMaxAttempts(), this.settings.reconnectIntervalMs());
            context.getReconnector().resubscribeIfSessionExpired(false).reconnect(true).delay(this.settings.reconnectIntervalMs(), TimeUnit.MILLISECONDS);
        } else {
            LineMqttService.LOG_$LI$().error("No connection to the broker {} ({}). Giving up after {} reconnect attempts", this.settings.url(), context.getCause().message, this.settings.reconnectMaxAttempts());
            context.getReconnector().reconnect(false);
            this.__givenUp.complete(null);
        }
    }
}
LineMqttService["__class"] = "dtps.ingest.LineMqttService";




import { ReconnectPolicy } from 'dtps/ingest/ReconnectPolicy';


import { IngestionPipeline } from 'dtps/ingest/IngestionPipeline';


import { MqttSettings } from 'dtps/ingest/MqttSettings';

