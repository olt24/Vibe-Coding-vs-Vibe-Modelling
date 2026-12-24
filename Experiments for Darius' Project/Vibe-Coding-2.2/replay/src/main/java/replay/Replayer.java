package replay;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.concurrent.locks.LockSupport;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;

/** Publishes the recorded messages with their original spacing. */
public final class Replayer {

	static final String CLIENT_ID = "dtps-replay";

	private final String brokerUrl;
	private final List<Message> messages;
	private final int passes; // 0 = endless
	private MqttClient client;

	public Replayer(String brokerUrl, List<Message> messages, int passes) {
		this.brokerUrl = brokerUrl;
		this.messages = messages;
		this.passes = passes;
	}

	public long run() throws InterruptedException {
		connectWithRetry();
		long total = 0;
		for (int pass = 1; passes == 0 || pass <= passes; pass++) {
			long published = runPass();
			total += published;
			log("Pass " + pass + " finished: " + published + " messages published");
			if (passes != 0 && pass == passes) {
				break;
			}
			LockSupport.parkNanos(Schedule.passGapNanos(messages.get(0).secondsSincePrevious()));
		}
		log("Published " + total + " messages in total");
		try {
			client.disconnect();
			client.close();
		} catch (MqttException e) {
			log("Disconnect failed: " + e.getMessage());
		}
		return total;
	}

	private long runPass() throws InterruptedException {
		long start = System.nanoTime();
		var first = messages.get(0).receiveTime();
		long count = 0;
		for (Message m : messages) {
			long deadline = Schedule.deadlineNanos(start, m.receiveTime(), first);
			long wait;
			while ((wait = deadline - System.nanoTime()) > 0) {
				LockSupport.parkNanos(wait);
				if (Thread.interrupted()) {
					throw new InterruptedException();
				}
			}
			publish(m);
			count++;
		}
		return count;
	}

	private void publish(Message m) throws InterruptedException {
		byte[] payload = m.payload().getBytes(StandardCharsets.UTF_8);
		while (true) {
			try {
				client.publish(m.topic(), payload, m.qos(), m.retained());
				return;
			} catch (MqttException e) {
				log("Publish failed (" + e.getMessage() + "), reconnecting");
				connectWithRetry();
			}
		}
	}

	private void connectWithRetry() throws InterruptedException {
		while (true) {
			try {
				if (client != null) {
					try {
						client.close(true);
					} catch (MqttException ignored) {
						// old client is discarded
					}
				}
				client = new MqttClient(brokerUrl, CLIENT_ID, new MemoryPersistence());
				MqttConnectOptions options = new MqttConnectOptions();
				options.setCleanSession(true);
				options.setAutomaticReconnect(false);
				options.setMaxInflight(1000);
				options.setConnectionTimeout(5);
				client.connect(options);
				log("Connected to " + brokerUrl);
				return;
			} catch (MqttException e) {
				log("Cannot connect to " + brokerUrl + " (" + e.getMessage() + "), retrying in 1 s");
				Thread.sleep(1000);
			}
		}
	}

	private static void log(String text) {
		System.out.println(java.time.LocalDateTime.now() + " " + text);
	}
}
