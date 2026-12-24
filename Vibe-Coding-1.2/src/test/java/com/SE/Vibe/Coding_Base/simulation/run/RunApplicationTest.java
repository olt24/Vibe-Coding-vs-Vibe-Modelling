package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.count;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

/** Runs in the whole application: next to the line's messages, and across shutdowns. */
@Timeout(90)
class RunApplicationTest {

	@TempDir
	Path directory;

	@Test
	void aRunLeavesTheLiveTwinsAloneAndIngestionGoesOn() throws Exception {
		try (ConfigurableApplicationContext application = start()) {
			MessageProcessor processor = application.getBean(MessageProcessor.class);
			LiveTwins live = application.getBean(LiveTwins.class);
			RunService runs = application.getBean(RunService.class);
			send(processor, "SortingLine01", "command", "\"<Color.BLUE: 2>\"");
			send(processor, "VacuumGripper01", "vacuumSensRotEncoderCounter", "2690");
			List<TwinSnapshot> before = live.all();
			List<TwinSnapshot> changes = new ArrayList<>();
			live.addListener(changes::add);

			// At s = 500 the simulated machines change state many times; no live twin may notice.
			runs.start(StoredRuns.parameters(60, 500, "1.0"));
			Thread.sleep(1_500);
			assertTrue(runs.status().generatedPackages() >= 5, runs.status().toString());
			assertEquals(before, live.all());
			assertEquals(List.of(), changes);

			// Messages that arrive during the run reach the live twins as ever.
			long received = processor.counts().received();
			send(processor, "HighBay01", "isExecuting", "true");
			send(processor, "ConveyorBelt01", "conveyorActForward", "true");
			assertEquals(received + 2, processor.counts().received());
			assertEquals(List.of("HighBay01", "ConveyorBelt01"),
					changes.stream().map(TwinSnapshot::machineName).toList());
			List<TwinSnapshot> during = live.all();
			assertEquals("RUNNING", during.get(5).state().name());

			runs.stop();

			assertEquals(during, live.all(), "ending and storing a run changes no live twin either");
			assertEquals(2, changes.size());
		}
	}

	@Test
	void theSimulationDoesNotEvenKnowTheLiveTwinsOrIngestion() throws IOException {
		try (Stream<Path> files = Files.walk(Path.of("src/main/java/com/SE/Vibe/Coding_Base/simulation"))) {
			for (Path file : files.filter(path -> path.toString().endsWith(".java")).toList()) {
				String source = Files.readString(file);
				for (String forbidden : List.of("LiveTwins", "TwinSnapshot", ".ingestion.", "MessageProcessor")) {
					assertFalse(source.contains(forbidden), file + " mentions " + forbidden);
				}
			}
		}
	}

	@Test
	void anOrderlyShutdownStopsAndStoresTheActiveRun() throws Exception {
		long id;
		try (ConfigurableApplicationContext application = start()) {
			id = application.getBean(RunService.class).start(StoredRuns.parameters(600, 500, "1.0"));
			Thread.sleep(700);
		}

		try (Database database = StoredRuns.open(url())) {
			Map<String, Object> run = StoredRuns.run(database, id);
			assertNotNull(run.get("time_ended"), "stored before the database closed");
			assertNotNull(run.get("total_energy"));
			assertTrue((Long) run.get("duration_ms") >= 700);
			assertEquals((long) (Integer) run.get("generated_packages"),
					count(database, "SELECT COUNT(*) FROM run_package WHERE run_id = ?", id));
			assertTrue((Integer) run.get("generated_packages") >= 3);
			assertEquals(6, count(database, "SELECT COUNT(*) FROM machine_result WHERE run_id = ?", id));
		}
		try (ConfigurableApplicationContext again = start()) {
			assertFalse(again.getBean(RunService.class).status().running());
		}
	}

	@Test
	void whatACrashLeavesBehindStaysUnfinishedAndDoesNotCountAsRunning() throws Exception {
		long interrupted;
		// After a crash the database holds what was stored when the run started, and nothing more.
		try (Database database = StoredRuns.open(url())) {
			interrupted = new RunStore(database).create(StoredRuns.parameters(10, 20, "3.0"), Instant.now());
		}

		try (ConfigurableApplicationContext application = start()) {
			RunService runs = application.getBean(RunService.class);
			assertFalse(runs.status().running());
			long next = runs.start(StoredRuns.parameters(10, 20, "3.0"));
			assertTrue(next > interrupted);
			Thread.sleep(200);
		}

		try (Database database = StoredRuns.open(url())) {
			assertNull(StoredRuns.run(database, interrupted).get("time_ended"));
			assertNull(StoredRuns.run(database, interrupted).get("total_energy"));
			assertEquals(2, count(database, "SELECT COUNT(*) FROM simulation_run"));
		}
	}

	private ConfigurableApplicationContext start() {
		return new SpringApplicationBuilder(VibeCodingBaseApplication.class)
				.run("--server.port=0", "--ftdt.mqtt.enabled=false", "--ftdt.db.url=" + url());
	}

	private String url() {
		return "jdbc:h2:file:" + directory.resolve("runs") + ";DB_CLOSE_ON_EXIT=FALSE";
	}

	private static void send(MessageProcessor processor, String machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
