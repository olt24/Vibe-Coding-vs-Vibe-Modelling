package com.SE.Vibe.Coding_Base.ingestion;

import java.lang.reflect.Method;
import java.time.Clock;
import java.time.Duration;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.config.MqttProperties;
import com.SE.Vibe.Coding_Base.config.SafeAddress;

import org.eclipse.paho.client.mqttv3.IMqttActionListener;
import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.IMqttToken;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttCallbackExtended;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

/**
 * Subscribes to the line's broker and hands every message to the {@link MessageProcessor}. Read-only:
 * it never publishes (CON-3). Runs from the start of the backend, whether or not a UI is connected
 * (ING-9).
 *
 * <p>This class retries the first connect itself; after that the client library reconnects. Each
 * successful connect subscribes again.
 *
 * <p>Each change of the connection is logged (SRS MAI-1): connected, lost, reconnected, and that the
 * first connect failed, once and not for every retry. No line holds a credential, also not one written
 * into the broker's URL.
 */
@Component
public class MqttSubscriber implements SmartLifecycle {

	static final String TOPIC_FILTER = "PLC/#";
	static final int QOS = 1;

	private static final Duration RETRY_DELAY = Duration.ofSeconds(2);
	private static final long DISCONNECT_TIMEOUT_MILLIS = 1_000;
	/** How often, and for how long after a stop, a reconnect timer created late is cancelled. */
	private static final Duration LATE_TIMER_CHECK = Duration.ofMillis(100);
	private static final Duration LATE_TIMER_WATCH = Duration.ofSeconds(5);
	/** The return code of a SUBACK that refuses the subscription. */
	private static final int SUBSCRIPTION_REFUSED = 0x80;

	private static final Logger LOG = LoggerFactory.getLogger(MqttSubscriber.class);

	private final MqttProperties properties;
	private final MessageProcessor processor;
	private final Clock clock;
	private final Duration retryDelay;
	/** Null when MQTT is switched off. */
	private final MqttAsyncClient client;
	private final Callback callback = new Callback();
	/** The broker's URL as it may be logged. */
	private final String shownUrl;
	/** Whether the URL holds credentials, which then what the library says might quote. */
	private final boolean urlHasSecrets;

	private ScheduledExecutorService scheduler;
	private volatile boolean running;
	private volatile boolean connectFailureLogged;
	private volatile boolean subscribeFailureLogged;
	/**
	 * Runs when the loss of a connection has been handled, just before the library creates its reconnect
	 * timer on the same thread. For tests that need a stop at exactly that moment.
	 */
	volatile Runnable afterConnectionLost = () -> {
	};

	@Autowired
	public MqttSubscriber(MqttProperties properties, MessageProcessor processor) {
		this(properties, processor, Clock.systemUTC(), RETRY_DELAY);
	}

	MqttSubscriber(MqttProperties properties, MessageProcessor processor, Clock clock, Duration retryDelay) {
		this.properties = properties;
		this.processor = processor;
		this.clock = clock;
		this.retryDelay = retryDelay;
		this.shownUrl = SafeAddress.of(properties.getUrl());
		this.urlHasSecrets = SafeAddress.hasSecrets(properties.getUrl());
		this.client = properties.isEnabled() ? createClient(properties.getUrl()) : null;
	}

	private static MqttAsyncClient createClient(String url) {
		try {
			// In memory: the default would write session files into the working directory.
			return new MqttAsyncClient(url, MqttOptions.newClientId(), new MemoryPersistence());
		}
		catch (IllegalArgumentException | MqttException ex) {
			throw new IllegalStateException(
					"The setting ftdt.mqtt.url (FTDT_MQTT_URL) is not a usable broker URL: '" + SafeAddress.of(url)
							+ "'. Expected for example tcp://localhost:1883",
					// The library's own words may quote the URL.
					SafeAddress.hasSecrets(url) ? null : ex);
		}
	}

	/** Whether a broker connection exists right now. */
	public boolean isConnected() {
		return client != null && client.isConnected();
	}

	/** Returns at once; connecting happens in the background. */
	@Override
	public synchronized void start() {
		if (running) {
			return;
		}
		running = true;
		if (client == null) {
			LOG.info("MQTT is switched off (ftdt.mqtt.enabled=false); the live twins will not change");
			return;
		}
		if (MqttOptions.isEmpty(properties.getUsername()) && !MqttOptions.isEmpty(properties.getPassword())) {
			LOG.warn("ftdt.mqtt.password is ignored because ftdt.mqtt.username is empty");
		}
		scheduler = Executors.newSingleThreadScheduledExecutor(task -> {
			Thread thread = new Thread(task, "mqtt-connect");
			thread.setDaemon(true);
			return thread;
		});
		client.setCallback(callback);
		LOG.info("Connecting to the MQTT broker at {}", shownUrl);
		scheduler.execute(this::connect);
	}

	private void connect() {
		if (!running) {
			return;
		}
		MqttConnectOptions options = MqttOptions.connectOptions(properties);
		try {
			client.connect(options, null, new IMqttActionListener() {

				@Override
				public void onSuccess(IMqttToken token) {
					// connectComplete does the rest, now and after every reconnect.
				}

				@Override
				public void onFailure(IMqttToken token, Throwable cause) {
					connectFailed(cause);
				}
			});
		}
		catch (MqttException | RuntimeException ex) {
			connectFailed(ex);
		}
	}

	private void connectFailed(Throwable cause) {
		if (!connectFailureLogged) {
			connectFailureLogged = true;
			LOG.warn("Could not connect to the MQTT broker at {}; will keep trying ({})", shownUrl,
					describe(cause));
		}
		else {
			LOG.debug("Still no connection to the MQTT broker ({})", describe(cause));
		}
		retryLater(this::connect);
	}

	private void subscribe() {
		if (!running || !client.isConnected()) {
			// The next connectComplete subscribes.
			return;
		}
		try {
			client.subscribe(TOPIC_FILTER, QOS, null, new IMqttActionListener() {

				@Override
				public void onSuccess(IMqttToken token) {
					int[] granted = token.getGrantedQos();
					if (granted != null && granted.length > 0 && granted[0] == SUBSCRIPTION_REFUSED) {
						subscribeFailed("the broker refused it");
					}
					else {
						subscribeFailureLogged = false;
						LOG.info("Subscribed to {}", TOPIC_FILTER);
					}
				}

				@Override
				public void onFailure(IMqttToken token, Throwable cause) {
					subscribeFailed(describe(cause));
				}
			});
		}
		catch (MqttException | RuntimeException ex) {
			subscribeFailed(describe(ex));
		}
	}

	private void subscribeFailed(String reason) {
		if (!subscribeFailureLogged) {
			subscribeFailureLogged = true;
			LOG.error("Could not subscribe to {}; will keep trying ({})", TOPIC_FILTER, reason);
		}
		else {
			LOG.debug("Still not subscribed to {} ({})", TOPIC_FILTER, reason);
		}
		retryLater(this::subscribe);
	}

	private synchronized void retryLater(Runnable task) {
		if (!running) {
			return;
		}
		try {
			scheduler.schedule(task, retryDelay.toMillis(), TimeUnit.MILLISECONDS);
		}
		catch (RejectedExecutionException ex) {
			LOG.debug("Not retrying: the subscriber is stopping");
		}
	}

	/** Ends all attempts and closes the connection. A stopped subscriber is not started again. */
	@Override
	public void stop() {
		synchronized (this) {
			if (!running) {
				return;
			}
			running = false;
			if (client == null) {
				return;
			}
			scheduler.shutdownNow();
		}
		// Outside the lock: the client's own threads may be waiting for it in a callback.
		try {
			if (client.isConnected()) {
				client.disconnect().waitForCompletion(DISCONNECT_TIMEOUT_MILLIS);
			}
		}
		catch (MqttException ex) {
			LOG.debug("Disconnecting failed ({})", describe(ex));
		}
		abort();
		try {
			client.close(true);
		}
		catch (MqttException ex) {
			LOG.warn("Could not close the MQTT client ({})", describe(ex));
		}
		if (cancelPendingReconnect()) {
			cancelLateReconnects();
		}
	}

	/**
	 * Ends whatever is left, in particular a connection attempt that is still in progress: Paho 1.2.5
	 * cannot close a connecting client, and the attempt would still succeed after the stop.
	 */
	private void abort() {
		try {
			// No DISCONNECT packet: after a normal disconnect nothing is left to send it on.
			client.disconnectForcibly(0, DISCONNECT_TIMEOUT_MILLIS, false);
		}
		catch (MqttException ex) {
			LOG.debug("Aborting the connection failed ({})", describe(ex));
		}
	}

	/**
	 * Ends the timer of the library's automatic reconnect, if there is one. In Paho 1.2.5, closing the
	 * client leaves its non-daemon thread behind, and the only public way to cancel it also starts a new
	 * attempt, so this calls the private method. A test fails if the thread survives, for example after
	 * an upgrade.
	 *
	 * @return false if that method cannot be called
	 */
	private boolean cancelPendingReconnect() {
		try {
			Method cancel = MqttAsyncClient.class.getDeclaredMethod("stopReconnectCycle");
			cancel.setAccessible(true);
			cancel.invoke(client);
			return true;
		}
		catch (ReflectiveOperationException | RuntimeException ex) {
			LOG.warn("Could not cancel the MQTT reconnect timer ({})", ex.toString());
			return false;
		}
	}

	/**
	 * Goes on cancelling for a while, without delaying the stop. Paho 1.2.5 reports a connection as gone
	 * before the thread that noticed it creates the reconnect timer, and an attempt that fails during the
	 * stop creates one too. Either can come after the first cancel; its first attempt is a second later.
	 */
	private void cancelLateReconnects() {
		Thread watch = new Thread(() -> {
			long end = System.nanoTime() + LATE_TIMER_WATCH.toNanos();
			do {
				try {
					Thread.sleep(LATE_TIMER_CHECK.toMillis());
				}
				catch (InterruptedException ex) {
					return;
				}
			}
			while (cancelPendingReconnect() && System.nanoTime() - end < 0);
		}, "mqtt-timer-cleanup");
		watch.setDaemon(true);
		watch.start();
	}

	String clientId() {
		return client.getClientId();
	}

	@Override
	public boolean isRunning() {
		return running;
	}

	/** The callback the client calls; also used directly by tests. */
	MqttCallbackExtended callback() {
		return callback;
	}

	private String describe(Throwable cause) {
		if (cause == null) {
			return "no reason given";
		}
		Throwable root = cause.getCause() != null ? cause.getCause() : cause;
		if (urlHasSecrets) {
			return root.getClass().getSimpleName();
		}
		return root == cause ? String.valueOf(cause.getMessage()) : cause.getMessage() + ": " + root.getMessage();
	}

	private final class Callback implements MqttCallbackExtended {

		@Override
		public void connectComplete(boolean reconnect, String serverUri) {
			LOG.info("{} to the MQTT broker at {}", reconnect ? "Reconnected" : "Connected", shownUrl);
			connectFailureLogged = false;
			subscribeFailureLogged = false;
			if (!running) {
				// An attempt got through while stopping. Not on this thread: the client may be waiting for it.
				Thread thread = new Thread(MqttSubscriber.this::abort, "mqtt-abort");
				thread.setDaemon(true);
				thread.start();
				return;
			}
			subscribe();
		}

		@Override
		public void connectionLost(Throwable cause) {
			LOG.warn("Lost the connection to the MQTT broker; reconnecting ({})", describe(cause));
			afterConnectionLost.run();
		}

		/**
		 * Runs on the client's callback thread, which does nothing but this until it returns, so
		 * messages keep their order. Nothing may escape: the client would disconnect (REL-1).
		 */
		@Override
		public void messageArrived(String topic, MqttMessage message) {
			try {
				processor.process(topic, message.getPayload(), clock.instant());
			}
			catch (Throwable ex) {
				logQuietly(ex);
			}
		}

		private void logQuietly(Throwable problem) {
			try {
				LOG.error("Processing an MQTT message failed", problem);
			}
			catch (Throwable ignored) {
				// Even failing to log must not leave the callback.
			}
		}

		@Override
		public void deliveryComplete(IMqttDeliveryToken token) {
			// FT-DT sends no messages.
		}
	}
}
