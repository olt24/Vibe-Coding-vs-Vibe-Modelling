package com.SE.Vibe.Coding_Base.persistence;

import static com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Duration;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker;
import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.beans.factory.config.BeanPostProcessor;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ApplicationContextInitializer;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.context.support.GenericApplicationContext;

/** The whole application, started twice on the same database file. */
@Timeout(90)
class RestartApplicationTest {

	private static final Duration SOON = Duration.ofSeconds(20);

	@TempDir
	Path directory;

	@Test
	void theSecondStartRestoresTheTwinsBeforeItSubscribes() throws Exception {
		try (FakeMqttBroker broker = new FakeMqttBroker()) {
			List<TwinSnapshot> beforeRestart;
			try (ConfigurableApplicationContext first = start(broker, new AtomicReference<>())) {
				await("subscribed", SOON, () -> !broker.subscriptions.isEmpty());
				send(broker, Machine.SORTING_LINE_01, "command", "\"<Color.BLUE: 2>\"");
				send(broker, Machine.SORTING_LINE_01, "sortingLineActRedEjector", "true");
				send(broker, Machine.VACUUM_GRIPPER_02, "vacuumSensRotEncoderCounter", "2690");
				send(broker, Machine.CONVEYOR_BELT_01, "conveyorActForward", "true");
				send(broker, Machine.VACUUM_GRIPPER_01, "vacuumSensArmEncoderCounter", "909");
				send(broker, Machine.MULTI_PROCESSING_01, "multiProcessingActGripperToOven", "true");
				send(broker, Machine.HIGH_BAY_01, "highbaySensVerticalEncoderCounter", "41");
				Thread.sleep(1_500);
				// These still wait for the machine's second when the application is closed.
				send(broker, Machine.HIGH_BAY_01, "highbaySensVerticalEncoderCounter", "42");
				int last = send(broker, Machine.HIGH_BAY_01, "isExecuting", "true");
				await("all processed", SOON, () -> broker.acknowledged.contains(last));
				beforeRestart = first.getBean(LiveTwins.class).all();
			}
			int storedByTheFirstRun;
			try (Database between = new Database(new DatabaseProperties(databaseUrl(), "sa", ""))) {
				storedByTheFirstRun = count(between);
			}

			broker.subscriptions.clear();
			AtomicReference<LiveTwins> secondTwins = new AtomicReference<>();
			AtomicReference<List<TwinSnapshot>> atSubscription = new AtomicReference<>();
			broker.onSubscribe = () -> atSubscription.set(secondTwins.get().all());
			try (ConfigurableApplicationContext second = start(broker, secondTwins)) {
				await("subscribed again", SOON, () -> !broker.subscriptions.isEmpty() && atSubscription.get() != null);

				assertNotNull(atSubscription.get());
				// Equal states, timestamps and attributes, already when the subscription is made.
				assertEquals(beforeRestart, atSubscription.get());
				assertEquals(beforeRestart, second.getBean(LiveTwins.class).all());

				Thread.sleep(1_500); // long enough for any write that restoring had caused
				assertEquals(storedByTheFirstRun, count(second.getBean(Database.class)), "restoring stores nothing");
			}
		}
	}

	/** Starts the application; {@code twins} receives its live twins as soon as they exist, still unrestored. */
	private ConfigurableApplicationContext start(FakeMqttBroker broker, AtomicReference<LiveTwins> twins) {
		ApplicationContextInitializer<GenericApplicationContext> watchTwins = context -> context
				.registerBean("liveTwinsWatcher", BeanPostProcessor.class, () -> new BeanPostProcessor() {

					@Override
					public Object postProcessAfterInitialization(Object bean, String name) {
						if (bean instanceof LiveTwins liveTwins) {
							twins.set(liveTwins);
						}
						return bean;
					}
				});
		return new SpringApplicationBuilder(VibeCodingBaseApplication.class)
				.initializers(watchTwins)
				// Command-line arguments take precedence over the test configuration.
				.run("--server.port=0", "--ftdt.mqtt.enabled=true", "--ftdt.mqtt.url=" + broker.url(),
						"--ftdt.db.url=" + databaseUrl());
	}

	private String databaseUrl() {
		return "jdbc:h2:file:" + directory.resolve("restart") + ";DB_CLOSE_ON_EXIT=FALSE";
	}

	private static int send(FakeMqttBroker broker, Machine machine, String signal, String value) {
		return broker.deliver("PLC/Island 1/Station/" + machine.machineName() + "/measurements/internal/" + signal,
				"{\"value\": " + value + "}");
	}

	private static int count(Database database) throws SQLException {
		try (Connection connection = database.connection();
				PreparedStatement query = connection.prepareStatement("SELECT COUNT(*) FROM machine_snapshot");
				ResultSet rows = query.executeQuery()) {
			rows.next();
			return rows.getInt(1);
		}
	}
}
