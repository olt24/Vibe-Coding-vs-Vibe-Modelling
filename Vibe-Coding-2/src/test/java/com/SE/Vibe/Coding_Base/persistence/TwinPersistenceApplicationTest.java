package com.SE.Vibe.Coding_Base.persistence;

import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.fileUrl;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.open;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.rows;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.update;
import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.function.BooleanSupplier;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.ingestion.FakeBroker;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.SortingBranch;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

/** The whole application, closed and started again on the same file database. */
class TwinPersistenceApplicationTest {

	private static final String ALL_ROWS = "SELECT * FROM machine_snapshot ORDER BY id";

	@TempDir
	Path directory;

	private ConfigurableApplicationContext start(String... further) {
		List<String> arguments = new ArrayList<>(List.of("--server.port=0",
				"--ftdt.db.url=" + fileUrl(directory)));
		arguments.addAll(List.of(further));
		if (arguments.stream().noneMatch(argument -> argument.startsWith("--ftdt.mqtt.enabled"))) {
			arguments.add("--ftdt.mqtt.enabled=false");
		}
		return new SpringApplicationBuilder(VibeCodingBaseApplication.class)
				.run(arguments.toArray(String[]::new));
	}

	@Test
	void showsTheSameTwinsAfterARestartAndWritesNoNewSnapshot() throws Exception {
		String before;
		try (ConfigurableApplicationContext application = start()) {
			feedAllTypes(application.getBean(MessageProcessor.class));
			before = twins(application);
		}
		List<String> stored = storedRows();

		String after;
		try (ConfigurableApplicationContext application = start()) {
			after = twins(application);
			// Longer than a write interval: a restore that counted as a change would show here.
			Thread.sleep(1_500);
		}

		assertThat(after).isEqualTo(before)
				.contains("\"colorPresent\":\"RED\"", "\"gripperPosition\":\"OVEN\"", "\"rotation\":42.35",
						"\"horizontal\":1500");
		assertThat(storedRows()).isEqualTo(stored).isNotEmpty();
	}

	/**
	 * A restored value must compare equal to the same value from a message: were a
	 * number or an enumeration restored in another form, every repeat would count as
	 * a change.
	 */
	@Test
	void treatsMessagesThatRepeatRestoredValuesAsNoChange() throws Exception {
		try (ConfigurableApplicationContext application = start()) {
			feedAllTypes(application.getBean(MessageProcessor.class));
		}
		List<String> stored = storedRows();

		try (ConfigurableApplicationContext application = start()) {
			List<String> changes = new CopyOnWriteArrayList<>();
			application.getBean(LiveTwinStore.class).addListener(twin -> changes.add(twin.machineName()));
			MessageProcessor processor = application.getBean(MessageProcessor.class);

			feedAllTypes(processor);

			assertThat(processor.counts().applied()).isEqualTo(6);
			assertThat(changes).isEmpty();
			Thread.sleep(1_500);
		}
		assertThat(storedRows()).isEqualTo(stored).isNotEmpty();
	}

	@Test
	void storesAPendingChangeWhenTheApplicationCloses() throws Exception {
		try (ConfigurableApplicationContext application = start()) {
			MessageProcessor processor = application.getBean(MessageProcessor.class);
			send(processor, "HighBay01", "highbaySensHorizontalEncoderCounter", "1");
			Thread.sleep(200);
			// Waits for the end of the interval that the first write began.
			send(processor, "HighBay01", "highbaySensHorizontalEncoderCounter", "2");
		}

		try (Database database = open(fileUrl(directory))) {
			assertThat(rows(database, "SELECT attributes FROM machine_snapshot ORDER BY id"))
					.hasSize(2)
					.last().asString().contains("\"horizontal\":2");
		}
	}

	/** The restore has to come before the subscription: the ejector needs the restored colour. */
	@Test
	void appliesTheFirstMessageFromTheBrokerToTheRestoredTwin() throws Exception {
		try (ConfigurableApplicationContext application = start()) {
			send(application.getBean(MessageProcessor.class), "SortingLine01", "command", "\"<Color.RED: 1>\"");
		}

		try (FakeBroker broker = new FakeBroker();
				ConfigurableApplicationContext application = start("--ftdt.mqtt.enabled=true",
						"--ftdt.mqtt.url=" + broker.url())) {
			await(() -> !broker.subscriptions.isEmpty());
			broker.publish(topic("SortingLine01", "sortingLineActRedEjector"),
					"{\"value\": true}".getBytes(StandardCharsets.UTF_8));
			await(() -> broker.acknowledged.size() == 1);

			assertThat(application.getBean(LiveTwinStore.class).get(Machine.SORTING_LINE_01).attributes())
					.containsEntry("ejectedToBranch", SortingBranch.MIDDLE);
		}
	}

	@Test
	void startsDespiteADamagedSnapshotAndKeepsTheRecord() throws Exception {
		try (ConfigurableApplicationContext application = start()) {
			feedAllTypes(application.getBean(MessageProcessor.class));
		}
		try (Database database = open(fileUrl(directory))) {
			update(database, "INSERT INTO machine_snapshot (machine_name, state, snapshot_timestamp, attributes) "
					+ "VALUES (?, ?, CURRENT_TIMESTAMP, ?)", "HighBay01", "RUNNING", "{damaged");
		}
		List<String> stored = storedRows();

		try (ConfigurableApplicationContext application = start()) {
			LiveTwinStore twins = application.getBean(LiveTwinStore.class);
			assertThat(twins.get(Machine.HIGH_BAY_01).timestamp()).isNull();
			assertThat(twins.get(Machine.HIGH_BAY_01).attributes()).containsEntry("horizontal", 0L);
			assertThat(twins.get(Machine.SORTING_LINE_01).attributes().get("colorPresent")).isNotNull();
		}
		assertThat(storedRows()).isEqualTo(stored);
	}

	private List<String> storedRows() throws SQLException {
		try (Database database = open(fileUrl(directory))) {
			return rows(database, ALL_ROWS);
		}
	}

	/** At least one change for each of the five machine types. */
	private static void feedAllTypes(MessageProcessor processor) {
		send(processor, "SortingLine01", "command", "\"<Color.RED: 1>\"");
		send(processor, "VacuumGripper02", "vacuumSensRotEncoderCounter", "1782");
		send(processor, "VacuumGripper02", "vacuumSensVerticalEncoderCounter", "807");
		send(processor, "ConveyorBelt01", "isExecuting", "true");
		send(processor, "MultiProcessing01", "multiProcessingSensVacuumGripperAtOven", "true");
		send(processor, "HighBay01", "highbaySensHorizontalEncoderCounter", "1500");
	}

	private static String topic(String machine, String signal) {
		return "PLC/Island 1/Type/" + machine + "/measurements/internal/" + signal;
	}

	private static void send(MessageProcessor processor, String machine, String signal, String value) {
		processor.process(topic(machine, signal), ("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8),
				Instant.now());
	}

	private static String twins(ConfigurableApplicationContext application)
			throws IOException, InterruptedException {
		String port = application.getEnvironment().getProperty("local.server.port");
		HttpRequest request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + "/api/twins")).build();
		return HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString()).body();
	}

	private static void await(BooleanSupplier condition) throws InterruptedException {
		Instant deadline = Instant.now().plusSeconds(15);
		while (!condition.getAsBoolean()) {
			assertThat(Instant.now()).as("timed out").isBefore(deadline);
			Thread.sleep(20);
		}
	}
}
