package replay;

import java.util.List;
import java.util.concurrent.locks.LockSupport;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;

/** Publishes recorded messages with their original spacing. */
public class Publisher implements AutoCloseable {

	static final String CLIENT_ID = "dtps-replay";

	private final MqttClient client;

	public Publisher(String brokerUrl) throws MqttException {
		this.client = new MqttClient(brokerUrl, CLIENT_ID, new MemoryPersistence());
	}

	/** Connects, retrying every second until the broker accepts the connection. */
	public void connectWithRetry() throws InterruptedException {
		MqttConnectOptions options = new MqttConnectOptions();
		options.setCleanSession(true);
		options.setAutomaticReconnect(false);
		options.setMaxInflight(1000);
		while (true) {
			try {
				client.connect(options);
				System.out.println("Connected to " + client.getServerURI());
				return;
			} catch (MqttException e) {
				System.out.println("Broker not reachable (" + e.getMessage() + "), retrying in 1 s");
				Thread.sleep(1000);
			}
		}
	}

	/** Publishes one pass and returns the number of published messages. */
	public int publishPass(List<ReplayMessage> messages) throws MqttException, InterruptedException {
		ReplayMessage first = messages.get(0);
		long start = System.nanoTime();
		int count = 0;
		for (ReplayMessage m : messages) {
			long deadline = Schedule.deadlineNanos(start, m, first);
			long ahead;
			while ((ahead = deadline - System.nanoTime()) >= 1_000_000L) {
				LockSupport.parkNanos(ahead);
				if (Thread.interrupted()) {
					throw new InterruptedException();
				}
			}
			client.publish(m.topic(), m.payloadBytes(), m.qos(), m.retain());
			count++;
		}
		return count;
	}

	@Override
	public void close() {
		try {
			if (client.isConnected()) {
				client.disconnect();
			}
			client.close();
		} catch (MqttException ignored) {
			// closing only
		}
	}
}
