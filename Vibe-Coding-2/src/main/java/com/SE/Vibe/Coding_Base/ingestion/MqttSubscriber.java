package com.SE.Vibe.Coding_Base.ingestion;

import java.lang.reflect.Field;
import java.time.Instant;
import java.util.Timer;
import java.util.UUID;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.config.MqttProperties;
import org.eclipse.paho.client.mqttv3.IMqttActionListener;
import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.IMqttToken;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttCallback;
import org.eclipse.paho.client.mqttv3.MqttCallbackExtended;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

/**
 * The only connection of FT-DT to the production line. It subscribes and
 * receives; it never publishes and sets no will.
 * <p>
 * It retries the first connect itself, because Paho reconnects automatically
 * only after one success, and subscribes again after every connect. Paho waits
 * for ever for the answer to a connect request, so a client whose attempt stays
 * unanswered is replaced by a new one. Callbacks of Paho must not block, so only
 * asynchronous client calls are made from them.
 */
@Component
@ConditionalOnProperty(name = "ftdt.mqtt.enabled", matchIfMissing = true)
@EnableConfigurationProperties(MqttProperties.class)
public class MqttSubscriber implements SmartLifecycle {

	static final String TOPIC_FILTER = "PLC/#";
	private static final int QOS = 1;
	private static final String CLIENT_ID_PREFIX = "ftdt-";
	private static final int SUBSCRIPTION_REJECTED = 0x80;

	private static final long RETRY_MILLIS = 2_000;
	private static final int CONNECTION_TIMEOUT_SECONDS = 10;
	// Paho doubles the delay while it is below this value, so 4 s is reached exactly.
	private static final int MAX_RECONNECT_DELAY_MILLIS = 4_000;
	private static final long QUIESCE_MILLIS = 500;
	private static final long DISCONNECT_TIMEOUT_MILLIS = 2_000;
	private static final long WATCH_MILLIS = 1_000;
	private static final long THREAD_END_LIMIT_NANOS = TimeUnit.SECONDS.toNanos(5);
	private static final long ATTEMPT_LIMIT_NANOS = TimeUnit.SECONDS.toNanos(CONNECTION_TIMEOUT_SECONDS);

	private final MqttProperties properties;
	private final MessageSink sink;
	private final Logger log;
	private final String brokerForLog;

	/** The client in use; callbacks of a replaced one are ignored. */
	private volatile Client client;
	private ScheduledExecutorService retries;
	private volatile boolean running;
	private volatile boolean subscribed;
	private volatile boolean outageReported;
	/** When the watch first saw the current attempt, or 0. */
	private long connectingSince;

	@Autowired
	public MqttSubscriber(MqttProperties properties, MessageProcessor processor) {
		this(properties, processor::process, LoggerFactory.getLogger(MqttSubscriber.class));
	}

	MqttSubscriber(MqttProperties properties, MessageSink sink, Logger log) {
		this.properties = properties;
		this.sink = sink;
		this.log = log;
		this.brokerForLog = withoutUserInfo(properties.getUrl());
		if (properties.getUsername().isEmpty() && !properties.getPassword().isEmpty()) {
			log.warn("ftdt.mqtt.password is ignored because ftdt.mqtt.username is empty");
		}
		// Created here so that an unusable URL stops the start.
		this.client = newClient();
	}

	/** What Paho calls; visible so that a test can call it as Paho does. */
	MqttCallback callback() {
		return client.callback;
	}

	/** Removes everything before the last {@code @}, where a URL carries credentials. */
	static String withoutUserInfo(String url) {
		return url.replaceAll("(?<=://).*@", "");
	}

	/** @return true while connected and the broker has accepted the subscription */
	public boolean isConnected() {
		return running && subscribed && client.isConnected();
	}

	@Override
	public synchronized void start() {
		if (running) {
			return;
		}
		running = true;
		retries = Executors.newSingleThreadScheduledExecutor(task -> {
			Thread thread = new Thread(task, "ftdt-mqtt-retry");
			thread.setDaemon(true);
			return thread;
		});
		log.info("Connecting to the MQTT broker at {}", brokerForLog);
		retries.execute(this::connect);
		retries.scheduleWithFixedDelay(this::replaceUnansweredClient, WATCH_MILLIS, WATCH_MILLIS,
				TimeUnit.MILLISECONDS);
	}

	@Override
	public synchronized void stop() {
		if (!running) {
			return;
		}
		running = false;
		subscribed = false;
		retries.shutdownNow();
		discard(client, true);
	}

	@Override
	public boolean isRunning() {
		return running;
	}

	/** Adds the one state that Paho does not make public, and keeps what belongs to this client. */
	private static final class Client extends MqttAsyncClient {

		private final MqttConnectOptions options;
		private MqttCallback callback;

		Client(String url, String clientId, MqttConnectOptions options) throws MqttException {
			// Without a persistence argument Paho writes files into the working directory.
			super(url, clientId, new MemoryPersistence());
			this.options = options;
		}

		boolean isConnecting() {
			return comms.isConnecting();
		}
	}

	private Client newClient() {
		try {
			String clientId = CLIENT_ID_PREFIX + UUID.randomUUID().toString().replace("-", "").substring(0, 12);
			Client created = new Client(properties.getUrl(), clientId, options());
			Callback callback = new Callback(created);
			created.callback = callback;
			created.setCallback(callback);
			return created;
		} catch (MqttException | IllegalArgumentException unusable) {
			// No cause and no URL: either could repeat credentials.
			throw new IllegalStateException("ftdt.mqtt.url (FTDT_MQTT_URL) is not a usable broker address; "
					+ "expected for example tcp://localhost:1883");
		}
	}

	private MqttConnectOptions options() {
		MqttConnectOptions options = new MqttConnectOptions();
		// Set explicitly: the default falls back to MQTT 3.1.
		options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
		options.setCleanSession(true);
		options.setAutomaticReconnect(true);
		options.setMaxReconnectDelay(MAX_RECONNECT_DELAY_MILLIS);
		options.setConnectionTimeout(CONNECTION_TIMEOUT_SECONDS);
		// MQTT 3.1.1 allows a password only together with a user name.
		if (!properties.getUsername().isEmpty()) {
			options.setUserName(properties.getUsername());
			if (!properties.getPassword().isEmpty()) {
				options.setPassword(properties.getPassword().toCharArray());
			}
		}
		return options;
	}

	/**
	 * Ends a client for good.
	 *
	 * @param sendDisconnect false if the broker never accepted the connection
	 */
	private void discard(Client old, boolean sendDisconnect) {
		// An attempt that is under way must not schedule the next one when it fails.
		old.options.setAutomaticReconnect(false);
		try {
			old.disconnectForcibly(QUIESCE_MILLIS, DISCONNECT_TIMEOUT_MILLIS, sendDisconnect);
		} catch (MqttException notConnected) {
			log.debug("There was no connection to end");
		}
		try {
			old.close(true);
		} catch (MqttException failure) {
			log.warn("The MQTT client did not close cleanly (reason {})", failure.getReasonCode());
		}
		// If the connection has just been lost, Paho may still be about to start the timer.
		awaitClientThreads(old);
		cancelReconnectTimer(old);
	}

	/**
	 * Waits until the threads that serve a client have ended. Paho starts its
	 * reconnect timer on one of them, after the callback that reports the loss of
	 * the connection; a timer cancelled before that would be started afterwards.
	 */
	private void awaitClientThreads(Client old) {
		// Paho names them "MQTT Rec: <client ID>" and so on.
		String suffix = ": " + old.getClientId();
		long deadline = System.nanoTime() + THREAD_END_LIMIT_NANOS;
		while (Thread.getAllStackTraces().keySet().stream().map(Thread::getName)
				.anyMatch(name -> name.endsWith(suffix) && !name.startsWith("MQTT Reconnect"))) {
			if (System.nanoTime() - deadline > 0) {
				log.warn("Threads of the MQTT client did not end in time");
				return;
			}
			try {
				Thread.sleep(10);
			} catch (InterruptedException interrupted) {
				Thread.currentThread().interrupt();
				return;
			}
		}
	}

	/**
	 * Paho 1.2.5 offers no way to end its reconnect timer: neither disconnect nor
	 * close cancels it, and its thread would stay alive. This reaches the private
	 * field; the tests that stop while reconnecting fail if it is ever renamed.
	 */
	private void cancelReconnectTimer(Client old) {
		try {
			Field field = MqttAsyncClient.class.getDeclaredField("reconnectTimer");
			field.setAccessible(true);
			if (field.get(old) instanceof Timer timer) {
				timer.cancel();
			}
		} catch (ReflectiveOperationException | RuntimeException failure) {
			log.warn("The reconnect timer of the MQTT client could not be cancelled: {}",
					failure.getClass().getSimpleName());
		}
	}

	private synchronized void connect() {
		Client current = client;
		if (!running || current.isConnected() || current.isConnecting()) {
			return;
		}
		try {
			current.connect(current.options, null, new IMqttActionListener() {
				@Override
				public void onSuccess(IMqttToken token) {
					// connectComplete subscribes, for this and every later connect.
				}

				@Override
				public void onFailure(IMqttToken token, Throwable failure) {
					if (current == client) {
						connectFailed(describe(failure));
					}
				}
			});
		} catch (MqttException | RuntimeException failure) {
			connectFailed(describe(failure));
		}
	}

	private void connectFailed(String reason) {
		reportOutage(reason);
		later(this::connect);
	}

	/** Logs the first failure of an outage, not every attempt. */
	private void reportOutage(String reason) {
		if (!outageReported) {
			outageReported = true;
			log.warn("Cannot connect to the MQTT broker at {} ({}); retrying", brokerForLog, reason);
		}
	}

	/**
	 * Runs on the retry thread and watches first attempts and Paho's reconnect
	 * attempts alike. Ending an unanswered attempt does not make Paho report a
	 * failure, so neither kind of retry would follow: the client is replaced.
	 */
	private synchronized void replaceUnansweredClient() {
		try {
			if (!running || !client.isConnecting()) {
				connectingSince = 0;
				return;
			}
			long now = System.nanoTime();
			if (connectingSince == 0) {
				connectingSince = now;
				return;
			}
			if (now - connectingSince < ATTEMPT_LIMIT_NANOS) {
				return;
			}
			connectingSince = 0;
			reportOutage("no answer within " + CONNECTION_TIMEOUT_SECONDS + " s");
			Client unanswered = client;
			client = newClient();
			subscribed = false;
			discard(unanswered, false);
			connect();
		} catch (RuntimeException failure) {
			// An exception that escaped would silently end the periodic watch.
			log.error("Watching the connection attempt failed", failure);
		}
	}

	private void subscribe(Client current) {
		if (!running || current != client || !current.isConnected()) {
			return;
		}
		try {
			current.subscribe(TOPIC_FILTER, QOS, null, new IMqttActionListener() {
				@Override
				public void onSuccess(IMqttToken token) {
					int[] granted = token.getGrantedQos();
					if (granted.length > 0 && granted[0] == SUBSCRIPTION_REJECTED) {
						subscriptionFailed(current, "rejected by the broker");
					} else {
						subscribed = true;
						log.info("Subscribed to {}", TOPIC_FILTER);
					}
				}

				@Override
				public void onFailure(IMqttToken token, Throwable failure) {
					subscriptionFailed(current, describe(failure));
				}
			});
		} catch (MqttException failure) {
			subscriptionFailed(current, describe(failure));
		}
	}

	private void subscriptionFailed(Client current, String reason) {
		log.warn("The subscription to {} failed ({}); retrying in {} s", TOPIC_FILTER, reason,
				RETRY_MILLIS / 1000);
		later(() -> subscribe(current));
	}

	private void later(Runnable task) {
		if (!running) {
			return;
		}
		try {
			retries.schedule(task, RETRY_MILLIS, TimeUnit.MILLISECONDS);
		} catch (RejectedExecutionException stopping) {
			log.debug("No retry because the subscriber is stopping");
		}
	}

	/** Names the kind of a failure without its messages, which could repeat the broker URL. */
	private static String describe(Throwable failure) {
		StringBuilder description = new StringBuilder(failure.getClass().getSimpleName());
		if (failure instanceof MqttException mqtt) {
			description.append(" reason ").append(mqtt.getReasonCode());
		}
		if (failure.getCause() != null) {
			description.append(", ").append(failure.getCause().getClass().getSimpleName());
		}
		return description.toString();
	}

	private final class Callback implements MqttCallbackExtended {

		private final Client owner;

		Callback(Client owner) {
			this.owner = owner;
		}

		@Override
		public void connectComplete(boolean reconnect, String serverUri) {
			if (owner != client) {
				return;
			}
			// A replacement client connects "for the first time", but the log tells of the outage.
			log.info(reconnect || outageReported ? "Reconnected to the MQTT broker at {}"
					: "Connected to the MQTT broker at {}", brokerForLog);
			outageReported = false;
			subscribe(owner);
		}

		@Override
		public void connectionLost(Throwable cause) {
			if (owner != client) {
				return;
			}
			subscribed = false;
			outageReported = true;
			log.warn("Lost the connection to the MQTT broker at {} ({}); reconnecting", brokerForLog,
					describe(cause));
		}

		@Override
		public void messageArrived(String topic, MqttMessage message) {
			Instant arrivalTime = Instant.now();
			// Anything that leaves this method makes Paho disconnect.
			try {
				sink.accept(topic, message.getPayload(), arrivalTime);
			} catch (Throwable failure) {
				try {
					log.error("Processing a message failed", failure);
				} catch (Throwable loggingFailed) {
					// Not even a failure to log may leave the callback.
				}
			}
		}

		@Override
		public void deliveryComplete(IMqttDeliveryToken token) {
			// FT-DT sends no messages, so there is nothing to complete.
		}
	}
}
