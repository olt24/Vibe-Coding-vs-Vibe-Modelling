package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.Runs.count;
import static com.SE.Vibe.Coding_Base.simulation.run.Runs.row;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Path;
import java.sql.SQLException;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.Map;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.persistence.Database;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.SpringApplication;
import org.springframework.context.ConfigurableApplicationContext;

/** The whole application, started and stopped on one file database, with a run under way. */
class RunsAcrossRestartsTest {

	@TempDir
	Path directory;

	private ConfigurableApplicationContext start() {
		return new SpringApplication(VibeCodingBaseApplication.class).run("--server.port=0",
				"--ftdt.db.url=" + Runs.fileUrl(directory), "--ftdt.mqtt.enabled=false");
	}

	@Test
	void anOrderlyShutdownEndsTheActiveRunAndStoresItBeforeTheDatabaseCloses() throws InterruptedException {
		long id;
		Instant beforeClose;
		try (ConfigurableApplicationContext application = start()) {
			RunService runs = application.getBean(RunService.class);
			// A year at speed 500 would take 17 hours.
			id = runs.start(RunParametersParser.parse(Runs.body("365", "0", "0", "500", "1.0", "1.0")));
			Thread.sleep(1_000);
			beforeClose = Instant.now();
		}

		String stored;
		try (ConfigurableApplicationContext application = start()) {
			assertEquals(RunStatus.NO_RUN, application.getBean(RunService.class).status(), "no run is active");
			Database database = application.getBean(Database.class);
			Map<String, Object> run = row(database, "SELECT * FROM simulation_run WHERE id = ?", id);
			Instant ended = ((OffsetDateTime) run.get("time_ended")).toInstant();
			assertTrue(!ended.isBefore(beforeClose.minusSeconds(1)), ended + " before " + beforeClose);
			assertTrue((Long) run.get("duration_ms") >= 900, run.toString());
			// One second at speed 500 is about 500 simulated seconds: several packages.
			assertTrue((Integer) run.get("generated_packages") >= 2, run.toString());
			assertEquals((long) (Integer) run.get("generated_packages"), count(database, "run_package"));
			assertEquals(6, count(database, "machine_result"));
			stored = Runs.everything(database);
		}

		// Stored runs survive further restarts unchanged, and a later run gets a larger ID.
		try (ConfigurableApplicationContext application = start()) {
			Database database = application.getBean(Database.class);
			assertEquals(stored, Runs.everything(database));
			long next = application.getBean(RunService.class).start(Runs.parameters(1, 1, "1.0"));
			assertTrue(next > id, next + " after " + id);
		}
	}

	/**
	 * A crash writes nothing more. What it leaves is what the start stored, so that is what is written
	 * here, with no service that could end it.
	 */
	@Test
	void aRunLeftBehindByACrashKeepsItsParametersAndIsNotRunning() throws SQLException {
		long id;
		try (ConfigurableApplicationContext application = start()) {
			id = application.getBean(RunStore.class).insertStarted(Runs.parameters(10, 20, "3.0"), Instant.now());
		}

		try (ConfigurableApplicationContext application = start()) {
			RunService runs = application.getBean(RunService.class);
			assertEquals(RunStatus.NO_RUN, runs.status());
			Database database = application.getBean(Database.class);
			assertNull(row(database, "SELECT * FROM simulation_run WHERE id = ?", id).get("time_ended"));
			assertEquals(1, count(database, "simulation_parameters"));
			assertEquals(0, count(database, "machine_result"));
			// It blocks nothing.
			assertNotNull(runs.start(Runs.parameters(1, 500, "1.0")));
		}
	}
}
