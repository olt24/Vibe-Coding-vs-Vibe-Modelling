package com.SE.Vibe.Coding_Base.persistence;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.ingestion.FakeBroker;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.SpringApplication;
import org.springframework.context.ConfigurableApplicationContext;

/** The whole application, started and stopped on one file database. */
class PersistenceAcrossRestartsTest {

	private static final Instant TIME = Instant.parse("2026-02-03T04:05:06.000000001Z");

	@TempDir
	Path directory;

	@Test
	void anEmptyDatabaseLeavesInitialValuesAndStoresNothing() throws SQLException, InterruptedException {
		try (ConfigurableApplicationContext application = start("false", "")) {
			for (Twin twin : registry(application).all()) {
				assertEquals(Twin.initial(twin.machine()), twin);
			}
			Thread.sleep(1_500);
			assertEquals(0, rows(application));
		}
	}

	@Test
	void changesAreStoredAndRestoredAfterARestartWithoutBeingStoredAgain()
			throws SQLException, InterruptedException {
		List<Twin> before;
		long stored;
		try (ConfigurableApplicationContext application = start("false", "")) {
			process(application, "SortingLine01", "isExecuting", "true", TIME);
			process(application, "SortingLine01", "command", "\"<Color.BLUE: 2>\"", TIME.plusSeconds(1));
			process(application, "HighBay01", "highbaySensHorizontalEncoderCounter", "780", TIME.plusSeconds(2));
			process(application, "VacuumGripper01", "vacuumSensRotEncoderCounter", "2690", TIME.plusSeconds(3));
			// Changes still waiting for their second are stored when the application closes.
			process(application, "HighBay01", "highbaySensHorizontalEncoderCounter", "781", TIME.plusSeconds(4));
			before = registry(application).all();
		}

		try (ConfigurableApplicationContext application = start("false", "")) {
			assertEquals(before, registry(application).all());
			assertNull(registry(application).get(Machine.CONVEYOR_BELT_01).timestamp());
			stored = rows(application);
			Thread.sleep(1_500);
			assertEquals(stored, rows(application), "restoring must not store anything");
		}
		try (ConfigurableApplicationContext application = start("false", "")) {
			assertEquals(stored, rows(application));
		}
	}

	@Test
	void aNewTimestampAloneIsNotStored() throws SQLException, InterruptedException {
		try (ConfigurableApplicationContext application = start("false", "")) {
			process(application, "HighBay01", "isExecuting", "true", TIME);
			await("the snapshot", () -> rowsUnchecked(application) == 1);
			Thread.sleep(1_100);

			process(application, "HighBay01", "isExecuting", "true", TIME.plusSeconds(5));
			Thread.sleep(500);

			assertEquals(1, rows(application));
		}
	}

	@Test
	void theTwinsAreRestoredBeforeTheFirstMessageFromTheBrokerArrives() throws SQLException {
		try (ConfigurableApplicationContext application = start("false", "")) {
			process(application, "HighBay01", "isExecuting", "true", TIME);
			process(application, "HighBay01", "highbaySensHorizontalEncoderCounter", "780", TIME);
		}

		try (FakeBroker broker = new FakeBroker();
				ConfigurableApplicationContext application = start("true", broker.url())) {
			broker.awaitSubscribe();
			// Delivered as early as possible. A restore after this would undo it.
			broker.deliver(topic("HighBay01", "isExecuting"),
					"{\"value\": false}".getBytes(StandardCharsets.UTF_8));
			await("the message",
					() -> registry(application).get(Machine.HIGH_BAY_01).state() == MachineState.IDLE);

			// The message acted on the restored twin, whose other values are still there.
			assertEquals(780L, registry(application).get(Machine.HIGH_BAY_01).attribute("horizontal"));
		}
	}

	private ConfigurableApplicationContext start(String mqttEnabled, String mqttUrl) {
		String database = directory.resolve("ftdt").toAbsolutePath().toString().replace('\\', '/');
		List<String> arguments = new ArrayList<>(List.of("--server.port=0",
				"--ftdt.db.url=jdbc:h2:file:" + database + ";DB_CLOSE_ON_EXIT=FALSE",
				"--ftdt.mqtt.enabled=" + mqttEnabled));
		if (!mqttUrl.isEmpty()) {
			arguments.add("--ftdt.mqtt.url=" + mqttUrl);
		}
		return new SpringApplication(VibeCodingBaseApplication.class).run(arguments.toArray(String[]::new));
	}

	private static TwinRegistry registry(ConfigurableApplicationContext application) {
		return application.getBean(TwinRegistry.class);
	}

	private static void process(ConfigurableApplicationContext application, String machine, String signal,
			String value, Instant time) {
		application.getBean(MessageProcessor.class).process(topic(machine, signal),
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), time);
	}

	private static String topic(String machine, String signal) {
		return "PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal;
	}

	private static long rows(ConfigurableApplicationContext application) throws SQLException {
		try (Connection connection = application.getBean(Database.class).getConnection();
				PreparedStatement statement = connection.prepareStatement("SELECT COUNT(*) FROM machine_snapshot");
				ResultSet result = statement.executeQuery()) {
			result.next();
			return result.getLong(1);
		}
	}

	private static long rowsUnchecked(ConfigurableApplicationContext application) {
		try {
			return rows(application);
		}
		catch (SQLException ex) {
			throw new AssertionError(ex);
		}
	}
}
