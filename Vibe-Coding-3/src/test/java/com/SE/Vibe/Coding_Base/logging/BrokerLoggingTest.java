package com.SE.Vibe.Coding_Base.logging;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import java.util.UUID;

import com.SE.Vibe.Coding_Base.ingestion.FakeBroker;

import org.junit.jupiter.api.Test;

/**
 * MAI-1: the log lines of the broker connection, and that no credential is anywhere in what the
 * application prints, read from a process of its own with the stand-in broker.
 */
class BrokerLoggingTest {

	private static final List<String> SECRETS = List.of("urlUserName", "urlSecretWord", "cfgUserName",
			"cfgSecretWord", "dbSecretWord");

	/** Also the subscriber's DEBUG lines, to see the retries and that they show nothing either. */
	private static final List<String> SHOW_RETRIES = List
			.of("-Dorg.slf4j.simpleLogger.log.com.SE.Vibe.Coding_Base.ingestion.MqttSubscriber=debug");

	private static String database() {
		return "--ftdt.db.url=jdbc:h2:mem:broker-" + UUID.randomUUID();
	}

	private static void assertNoSecrets(AppProcess application) {
		for (String secret : SECRETS) {
			assertFalse(application.output().contains(secret), () -> secret + " in:\n" + application.output());
		}
	}

	private static String theOne(AppProcess application, String pattern, String level) {
		List<String> lines = application.matching(pattern);
		assertEquals(1, lines.size(), () -> pattern + " in:\n" + application.output());
		assertTrue(lines.get(0).contains(" " + level + " "), lines.get(0));
		return lines.get(0);
	}

	@Test
	void eachChangeOfTheConnectionIsLoggedOnceAndWithoutCredentials() throws Exception {
		int port = FakeBroker.freePort();
		String shown = "tcp://***@127.0.0.1:" + port;
		try (AppProcess application = new AppProcess(SHOW_RETRIES, database(), "--ftdt.mqtt.enabled=true",
				"--ftdt.mqtt.url=tcp://urlUserName:urlSecretWord@127.0.0.1:" + port,
				"--ftdt.mqtt.username=cfgUserName", "--ftdt.mqtt.password=cfgSecretWord")) {
			// No broker yet: the first connect fails, and so do the retries every 2 s.
			application.await("Could not connect");
			long deadline = System.nanoTime() + 30_000_000_000L;
			while (application.matching("Still no connection").size() < 2) {
				assertTrue(System.nanoTime() < deadline, application.output());
				Thread.sleep(100);
			}
			String failure = theOne(application, "Could not connect", "WARN");
			assertTrue(failure.contains("Could not connect to the MQTT broker at " + shown), failure);

			try (FakeBroker broker = new FakeBroker(port)) {
				application.await("Connected to the MQTT broker");
				// The configured credentials did reach the broker, so their absence below means something.
				assertEquals("cfgSecretWord", broker.awaitConnect().password());
				broker.awaitSubscribe();
				String connected = theOne(application, " - Connected to the MQTT broker", "INFO");
				assertTrue(connected.endsWith(shown), connected);

				broker.stop();
				application.await("Lost the connection");
				broker.start();
				application.await("Reconnected to the MQTT broker");

				theOne(application, "Lost the connection to the MQTT broker", "WARN");
				String back = theOne(application, "Reconnected to the MQTT broker", "INFO");
				assertTrue(back.endsWith(shown), back);
				assertTrue(application.indexOf("Could not connect") < application.indexOf(" - Connected")
						&& application.indexOf(" - Connected") < application.indexOf("Lost the connection")
						&& application.indexOf("Lost the connection") < application.indexOf("Reconnected"),
						application.output());

				assertEquals(0, application.quit(), application.output());
			}
			theOne(application, "Could not connect", "WARN");
			assertNoSecrets(application);
		}
	}

	/** The start fails: neither the message nor anything behind it may show what the address held. */
	@Test
	void anUnusableBrokerAddressStopsTheStartWithoutShowingItsCredentials() throws Exception {
		try (AppProcess application = new AppProcess(List.of(), database(), "--ftdt.mqtt.enabled=true",
				"--ftdt.mqtt.url=ftp://urlUserName:urlSecretWord@broker:21",
				"--ftdt.mqtt.password=cfgSecretWord")) {
			assertNotEquals(0, application.awaitExit(), application.output());

			assertTrue(application.output().contains("ftdt.mqtt.url (FTDT_MQTT_URL) is not a usable broker URL: "
					+ "'ftp://***@broker:21'"), application.output());
			assertNoSecrets(application);
		}
	}

	@Test
	void anUnusableDatabaseAddressStopsTheStartWithoutShowingItsCredentials() throws Exception {
		try (AppProcess application = new AppProcess(List.of(), "--ftdt.mqtt.enabled=false",
				"--ftdt.db.url=jdbc:h2:mem:x;PASSWORD=dbSecretWord;NO_SUCH_SETTING=1")) {
			assertNotEquals(0, application.awaitExit(), application.output());

			assertTrue(application.output().contains("jdbc:h2:mem:x;PASSWORD=***"), application.output());
			assertNoSecrets(application);
		}
	}
}
