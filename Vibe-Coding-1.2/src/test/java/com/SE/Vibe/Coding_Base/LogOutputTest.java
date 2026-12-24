package com.SE.Vibe.Coding_Base;

import static com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.File;
import java.io.IOException;
import java.io.UncheckedIOException;
import java.net.InetAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;
import java.util.function.BooleanSupplier;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.run.StoredRuns;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.api.io.TempDir;

/**
 * What a whole application really writes to its log (MAI-1): it runs in a Java process of its own, with a
 * broker that is missing, refuses logins, goes away and comes back, and with secrets in every setting that
 * may hold one.
 */
@Timeout(120)
class LogOutputTest {

	private static final Duration SOON = Duration.ofSeconds(30);

	@TempDir
	Path directory;

	private Process application;
	private Path output;
	private FakeMqttBroker broker;
	private final HttpClient http = HttpClient.newHttpClient();
	private int port;

	@AfterEach
	void stop() throws InterruptedException {
		if (application != null) {
			application.destroyForcibly().waitFor(20, TimeUnit.SECONDS);
		}
		if (broker != null) {
			broker.close();
		}
	}

	@Test
	void logsEachEventOnceAndNothingSecretOrPersonal() throws Exception {
		int brokerPort = FakeMqttBroker.freePort();
		broker = new FakeMqttBroker(brokerPort);
		start("--ftdt.mqtt.url=tcp://urluser7:urlpass7@127.0.0.1:" + brokerPort,
				"--ftdt.mqtt.username=brokeruser7", "--ftdt.mqtt.password=brokerpass7",
				"--ftdt.db.username=dbuser7", "--ftdt.db.password=dbpass7", "--ftdt.random.seed=42");

		// Not there for several attempts, then there but refusing the login.
		expect("the first failure is logged", SOON, () -> lines("Cannot reach the MQTT broker").size() >= 1);
		Thread.sleep(2_500);
		broker.connectsToRefuse = 3;
		broker.start();
		expect("connected", SOON, () -> broker.subscriptions.size() == 1);
		expect("the connection is logged", SOON, () -> lines("Connected to the MQTT broker").size() >= 1);
		assertEquals(0, lines("Lost the connection").size(), "a refused login is no lost connection: " + log());

		// Away for several attempts, back refusing the login, then accepting again. Twice.
		for (int outage = 1; outage <= 2; outage++) {
			int expected = outage;
			broker.stop();
			expect("the loss is logged", SOON, () -> lines("Lost the connection").size() >= expected);
			Thread.sleep(2_500);
			broker.connectsToRefuse = 2;
			broker.start();
			expect("subscribed again", SOON, () -> broker.subscriptions.size() == expected + 1);
			expect("the reconnection is logged", SOON,
					() -> lines("Reconnected to the MQTT broker").size() >= expected);
		}

		// The run of AC-4, at a speed that takes 7 s, and one that is stopped.
		long first = startRun(StoredRuns.json(60, 500, "1.5"));
		expect("the end of the run is logged", SOON, () -> lines("Run " + first + " ended").size() >= 1);
		long second = startRun(StoredRuns.json(600, 1, "1.0"));
		post("/api/simulation/stop", "");
		expect("the stop is logged", SOON, () -> lines("Run " + second + " ended").size() >= 1);
		Thread.sleep(1_500);

		assertEquals(1, lines("Cannot reach the MQTT broker").size(), "once for the outage: " + log());
		assertEquals(1, lines(" - Connected to the MQTT broker").size(), log());
		assertEquals(2, lines("Lost the connection").size(), "once for each outage: " + log());
		assertEquals(2, lines("Reconnected to the MQTT broker").size(), log());

		assertEquals(1, lines("Random draws are seeded with ftdt.random.seed 42").size(), log());
		List<String> starts = lines("Run " + first + " started");
		assertEquals(1, starts.size(), log());
		assertTrue(starts.get(0).contains(" INFO ") && starts.get(0).endsWith("T = 0 d 0 h 60 min (60 min), s = 500,"
				+ " g = 1.5, m: SortingLine01 1.0, VacuumGripper02 1.0, ConveyorBelt01 1.0, VacuumGripper01 1.0,"
				+ " MultiProcessing01 1.0, HighBay01 1.0"), starts.get(0));
		List<String> overheatings = lines("overheated at simulated time");
		assertEquals(2, overheatings.size(), log());
		for (String line : overheatings) {
			assertTrue(line.contains(" INFO ") && line.matches(".*Run " + first
					+ ": VacuumGripper01 overheated at simulated time [0-9]+\\.[0-9]{3} s \\([0-9]+:[0-9]{2}:[0-9]{2}\\)"),
					line);
		}
		List<String> ends = lines("Run " + first + " ended");
		assertEquals(1, ends.size(), log());
		assertTrue(ends.get(0).matches(".* INFO .*Run " + first + " ended \\(reached T\\): real duration [0-9]+\\.[0-9]"
				+ " s, simulated duration 3600\\.000 s \\(1:00:00\\)"), ends.get(0));
		assertTrue(lines("Run " + second + " ended (stopped)").size() == 1, log());

		assertNothingSecretOrPersonal(log());
	}

	/**
	 * A failed start writes whole stack traces, with the folders classes were loaded from and, here, the path
	 * of the database file, which lies in the home folder where the temporary folder does.
	 */
	@Test
	void aFailedStartSaysWhyAndNamesNeitherTheAccountNorTheHomeFolder() throws Exception {
		String url = "jdbc:h2:file:" + directory.resolve("taken").toString().replace('\\', '/') + ";DB_CLOSE_ON_EXIT=FALSE";
		try (Database held = new Database(new DatabaseProperties(url, "sa", ""))) {
			launch("--ftdt.db.url=" + url);
			assertTrue(application.waitFor(60, TimeUnit.SECONDS), "it did not give up: " + log());
		}

		assertTrue(application.exitValue() != 0, log());
		// What went wrong can still be read.
		assertTrue(log().contains("Cannot open the database configured by ftdt.db.url"), log());
		assertTrue(log().contains("Database may be already in use"), log());
		String account = System.getProperty("user.name");
		assertTrue(!Pattern.compile("(?<![A-Za-z0-9])" + Pattern.quote(account) + "(?![A-Za-z0-9])").matcher(log()).find(),
				"the log names the operating system account");
		String home = System.getProperty("user.home");
		assertTrue(!log().contains(home) && !log().contains(home.replace('\\', '/')), "the log names the home folder");
	}

	private static void assertNothingSecretOrPersonal(String log) throws IOException {
		for (String secret : List.of("urluser7", "urlpass7", "brokeruser7", "brokerpass7", "dbuser7", "dbpass7")) {
			assertTrue(!log.contains(secret), secret + " is in the log:\n" + log);
		}
		String account = System.getProperty("user.name");
		assertTrue(!Pattern.compile("(?<![A-Za-z0-9])" + Pattern.quote(account) + "(?![A-Za-z0-9])").matcher(log).find(),
				"the log names the operating system account");
		String computer = InetAddress.getLocalHost().getHostName();
		assertTrue(!log.contains(computer), "the log names the computer");
		for (String folder : List.of(System.getProperty("user.dir"), System.getProperty("user.home"))) {
			assertTrue(!log.contains(folder) && !log.contains(folder.replace('\\', '/')),
					"the log names a folder of the user: " + folder);
		}
	}

	/** Waits like the broker's helper, and shows the log if the wait is in vain. */
	private void expect(String what, Duration timeout, BooleanSupplier condition) {
		try {
			await(what, timeout, condition);
		}
		catch (AssertionError e) {
			throw new AssertionError(e.getMessage() + "; the log:\n" + log(), e);
		}
	}

	private void start(String... settings) throws IOException {
		launch(settings);
		expect("the application answers", Duration.ofSeconds(60), () -> {
			try {
				return http.send(HttpRequest.newBuilder(uri("/api/status")).build(),
						HttpResponse.BodyHandlers.discarding()).statusCode() == 200;
			}
			catch (IOException e) {
				assertTrue(application.isAlive(), "the application ended: " + log());
				return false;
			}
			catch (InterruptedException e) {
				throw new IllegalStateException(e);
			}
		});
	}

	/** The application in a process of its own, writing to the log. */
	private void launch(String... settings) throws IOException {
		port = FakeMqttBroker.freePort();
		output = directory.resolve("application.log");
		// The class path is long; an argument file keeps it clear of command-line limits.
		Path arguments = directory.resolve("java.args");
		Files.writeString(arguments,
				"-cp \"" + System.getProperty("java.class.path").replace('\\', '/') + "\"", StandardCharsets.UTF_8);
		List<String> command = new ArrayList<>(List.of(
				System.getProperty("java.home") + File.separator + "bin" + File.separator + "java",
				"@" + arguments, VibeCodingBaseApplication.class.getName(), "--server.port=" + port,
								// The settings of the tests are on the class path too and switch MQTT off.
				"--ftdt.mqtt.enabled=true"));
		// Last, so that a test can name a database of its own.
		if (List.of(settings).stream().noneMatch(setting -> setting.startsWith("--ftdt.db.url="))) {
			command.add("--ftdt.db.url=jdbc:h2:mem:log-output");
		}
		command.addAll(List.of(settings));
		application = new ProcessBuilder(command).redirectErrorStream(true).redirectOutput(output.toFile()).start();
	}

	private String log() {
		try {
			// Whatever the console's character set: every byte reads as some character.
			return new String(Files.readAllBytes(output), Charset.forName("ISO-8859-1"));
		}
		catch (IOException e) {
			throw new UncheckedIOException(e);
		}
	}

	private List<String> lines(String part) {
		return log().lines().filter(line -> line.contains(part)).toList();
	}

	private URI uri(String path) {
		return URI.create("http://localhost:" + port + path);
	}

	private String post(String path, String body) throws Exception {
		HttpResponse<String> answer = http.send(HttpRequest.newBuilder(uri(path))
				.header("Content-Type", "application/json").POST(HttpRequest.BodyPublishers.ofString(body)).build(),
				HttpResponse.BodyHandlers.ofString());
		assertTrue(answer.statusCode() < 300, answer.body());
		return answer.body();
	}

	private long startRun(String parameters) throws Exception {
		return Long.parseLong(post("/api/simulation/start", parameters).replaceAll("\\D", ""));
	}
}
