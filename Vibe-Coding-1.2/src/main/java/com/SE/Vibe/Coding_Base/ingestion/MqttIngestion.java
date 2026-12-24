package com.SE.Vibe.Coding_Base.ingestion;

import java.lang.reflect.Field;
import java.net.URI;
import java.net.URISyntaxException;
import java.time.Clock;
import java.time.Duration;
import java.util.Timer;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicBoolean;

import com.SE.Vibe.Coding_Base.config.MqttProperties;

import org.eclipse.paho.client.mqttv3.IMqttActionListener;
import org.eclipse.paho.client.mqttv3.IMqttToken;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

/**
 * Keeps FT-DT subscribed to the line's messages. It only ever subscribes: FT-DT must never send
 * anything to the line (CON-3).
 *
 * <p>As a {@link SmartLifecycle} it starts after all beans have been created and stops before they
 * are destroyed. Starting never waits for the broker.
 */
@Component
public class MqttIngestion implements SmartLifecycle {

	static final String TOPIC_FILTER = "PLC/#";
	private static final int QOS = 1;
	private static final int SUBSCRIPTION_REFUSED = 0x80;

	private static final Duration FIRST_CONNECT_RETRY_PAUSE = Duration.ofSeconds(1);
	// Paho's default lets the pause between reconnect attempts grow to 128 s.
	private static final int MAX_RECONNECT_DELAY_MILLIS = 5_000;
	private static final int CONNECTION_TIMEOUT_SECONDS = 10;
	private static final long OUTCOME_CHECK_MILLIS = 20;

	private static final Logger log = LoggerFactory.getLogger(MqttIngestion.class);

	private final MqttProperties properties;
	private final MqttMessageCallback.MessageHandler handler;

	private volatile boolean running;
	private volatile MqttAsyncClient client;
	// Paho keeps a reference to these options, which shutDown relies on.
	private MqttConnectOptions options;
	private Thread connector;

	@Autowired
	public MqttIngestion(MqttProperties properties, MessageProcessor processor) {
		this(properties, processor::process);
	}

	MqttIngestion(MqttProperties properties, MqttMessageCallback.MessageHandler handler) {
		this.properties = properties;
		this.handler = handler;
	}

	@Override
	public synchronized void start() {
		if (running) {
			return;
		}
		if (!properties.enabled()) {
			log.info("MQTT is switched off");
			running = true;
			return;
		}
		MqttAsyncClient newClient = createClient();
		// Set when Paho reports a connection. A reported loss would not do: Paho also reports one when
		// the broker refuses the login.
		AtomicBoolean established = new AtomicBoolean();
		newClient.setCallback(new MqttMessageCallback(handler, () -> {
			established.set(true);
			subscribe(newClient);
		}, Clock.systemUTC(), LoggerFactory.getLogger(MqttMessageCallback.class)));
		MqttConnectOptions newOptions = connectOptions();
		options = newOptions;
		client = newClient;
		running = true;
		connector = new Thread(() -> connectUntilFirstSuccess(newClient, newOptions, established), "mqtt-connector");
		connector.setDaemon(true);
		connector.start();
	}

	@Override
	public synchronized void stop() {
		if (!running) {
			return;
		}
		running = false;
		if (connector != null) {
			connector.interrupt();
			try {
				connector.join(Duration.ofSeconds(5).toMillis());
			}
			catch (InterruptedException e) {
				Thread.currentThread().interrupt();
			}
			connector = null;
		}
		MqttAsyncClient stopping = client;
		client = null;
		if (stopping != null) {
			shutDown(stopping, options);
		}
	}

	@Override
	public boolean isRunning() {
		return running;
	}

	/** Whether the connection to the broker is up. */
	public boolean isConnected() {
		MqttAsyncClient current = client;
		return current != null && current.isConnected();
	}

	/** Whether the thread making the first connection is still at work. */
	synchronized boolean isMakingFirstConnection() {
		return connector != null && connector.isAlive();
	}

	/** The identifier of the current client, or null while there is none. */
	String clientId() {
		MqttAsyncClient current = client;
		return current == null ? null : current.getClientId();
	}

	private MqttAsyncClient createClient() {
		requireHost();
		// "ftdt-" and 16 hex digits stay within the 23 characters every MQTT 3.1.1 broker accepts.
		String clientId = "ftdt-" + UUID.randomUUID().toString().replace("-", "").substring(0, 16);
		try {
			// The default persistence would write files into the working directory.
			return new MqttAsyncClient(properties.url(), clientId, new MemoryPersistence());
		}
		catch (IllegalArgumentException | MqttException e) {
			// The cause is not attached: its message may repeat the address with credentials in it.
			throw invalidAddress();
		}
	}

	/**
	 * Rejects an address from which Java reads no host, such as one with a port that is not a number or
	 * an underscore in the host name. Paho 1.2.5 would accept it, then try to patch the JDK's URI class,
	 * which JDK 17 and later forbid: every connection attempt would fail.
	 */
	private void requireHost() {
		try {
			if (new URI(properties.url()).getHost() == null) {
				throw invalidAddress();
			}
		}
		catch (URISyntaxException e) {
			throw invalidAddress();
		}
	}

	private IllegalStateException invalidAddress() {
		return new IllegalStateException("ftdt.mqtt.url is not a valid MQTT broker address (expected, for example,"
				+ " tcp://host:1883, with no underscore in the host name): " + properties.urlForLog());
	}

	private MqttConnectOptions connectOptions() {
		MqttConnectOptions options = new MqttConnectOptions();
		// The default would fall back to MQTT 3.1.
		options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
		options.setCleanSession(true);
		// Takes over after the first successful connection only.
		options.setAutomaticReconnect(true);
		options.setMaxReconnectDelay(MAX_RECONNECT_DELAY_MILLIS);
		options.setConnectionTimeout(CONNECTION_TIMEOUT_SECONDS);
		if (!properties.username().isEmpty()) {
			options.setUserName(properties.username());
			if (!properties.password().isEmpty()) {
				options.setPassword(properties.password().toCharArray());
			}
		}
		return options;
	}

	/**
	 * Tries to connect until there has been a connection once. From then on Paho reconnects by itself,
	 * even if the link is already down again, and this must not try to connect any more.
	 */
	private void connectUntilFirstSuccess(MqttAsyncClient connecting, MqttConnectOptions with,
			AtomicBoolean established) {
		log.info("Connecting to the MQTT broker at {}", properties.urlForLog());
		boolean failureLogged = false;
		while (running && !established.get() && !connecting.isConnected()) {
			try {
				IMqttToken attempt = connecting.connect(with);
				awaitOutcome(attempt, established);
				if (established.get()) {
					return;
				}
				// Throws if the attempt failed, was refused or has not ended in time.
				attempt.waitForCompletion(1);
				return;
			}
			catch (InterruptedException e) {
				return;
			}
			catch (MqttException | RuntimeException e) {
				if (established.get()) {
					return;
				}
				if (running && !failureLogged) {
					log.warn("Cannot reach the MQTT broker, retrying until it is there: {}", e.toString());
					failureLogged = true;
				}
			}
			try {
				Thread.sleep(FIRST_CONNECT_RETRY_PAUSE.toMillis());
			}
			catch (InterruptedException e) {
				return;
			}
		}
	}

	/**
	 * Waits until the attempt has ended or there has been a connection. Waiting for the attempt alone is
	 * not enough: if the link drops just as it is made, Paho 1.2.5 can reconnect by itself and never
	 * complete the first request.
	 */
	private void awaitOutcome(IMqttToken attempt, AtomicBoolean established) throws InterruptedException {
		// The connection timeout ends an attempt; the extra seconds are only a safeguard.
		long deadline = System.nanoTime() + Duration.ofSeconds(CONNECTION_TIMEOUT_SECONDS + 5).toNanos();
		// A failed or refused attempt does not become "complete" in Paho; it only gets an exception.
		while (running && !established.get() && !attempt.isComplete() && attempt.getException() == null
				&& System.nanoTime() < deadline) {
			Thread.sleep(OUTCOME_CHECK_MILLIS);
		}
		if (established.get() && !attempt.isComplete()) {
			log.info("Connected to the broker before the first connect request completed");
		}
	}

	/** A clean session forgets subscriptions, so this runs after every connection. */
	private void subscribe(MqttAsyncClient connected) {
		try {
			// The asynchronous call is safe inside a Paho callback.
			connected.subscribe(TOPIC_FILTER, QOS, null, new IMqttActionListener() {

				@Override
				public void onSuccess(IMqttToken token) {
					int[] granted = token.getGrantedQos();
					if (granted.length > 0 && granted[0] == SUBSCRIPTION_REFUSED) {
						log.error("The MQTT broker refused the subscription to {}; no messages will arrive",
								TOPIC_FILTER);
					}
					else {
						log.info("Subscribed to {}", TOPIC_FILTER);
					}
				}

				@Override
				public void onFailure(IMqttToken token, Throwable failure) {
					log.error("Subscribing to {} failed: {}", TOPIC_FILTER, String.valueOf(failure));
				}
			});
		}
		catch (MqttException e) {
			log.error("Subscribing to {} failed: {}", TOPIC_FILTER, e.toString());
		}
	}

	private static void shutDown(MqttAsyncClient stopping, MqttConnectOptions options) {
		// First, so that a reconnect attempt failing during the shutdown cannot schedule another one.
		options.setAutomaticReconnect(false);
		try {
			if (stopping.isConnected()) {
				stopping.disconnect(1_000).waitForCompletion(5_000);
			}
			else {
				// Ends an attempt that is still under way.
				stopping.disconnectForcibly(0, 1_000, false);
			}
		}
		catch (MqttException e) {
			log.debug("Ignored while disconnecting from the MQTT broker: {}", e.toString());
		}
		cancelReconnectTimer(stopping);
		try {
			stopping.close(true);
		}
		catch (MqttException e) {
			log.warn("The MQTT client did not close cleanly: {}", e.toString());
		}
	}

	/**
	 * Paho 1.2.5 cancels its reconnect timer only after a successful reconnect: neither disconnecting
	 * nor closing does it, which leaves a non-daemon thread behind when the client is stopped while the
	 * broker is away. There is no public method for this. MqttIngestionTest fails if the field changes.
	 */
	private static void cancelReconnectTimer(MqttAsyncClient stopping) {
		try {
			Field field = MqttAsyncClient.class.getDeclaredField("reconnectTimer");
			field.setAccessible(true);
			if (field.get(stopping) instanceof Timer timer) {
				timer.cancel();
				field.set(stopping, null);
			}
		}
		catch (ReflectiveOperationException | RuntimeException e) {
			log.warn("Could not cancel the MQTT reconnect timer: {}", e.toString());
		}
	}
}
