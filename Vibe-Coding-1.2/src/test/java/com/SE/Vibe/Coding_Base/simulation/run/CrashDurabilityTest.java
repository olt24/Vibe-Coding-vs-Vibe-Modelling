package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.api.io.TempDir;

/**
 * What is reported as stored is on disk: a second Java process stores a run and dies the moment the call
 * returns, as in a crash. Left to itself, H2 would write it up to half a second later and lose it.
 */
@Timeout(120)
class CrashDurabilityTest {

	@TempDir
	Path directory;

	@Test
	void aStartedRunSurvivesACrashRightAfterItIsStored() throws Exception {
		String url = crashAfter("start");

		try (Database database = StoredRuns.open(url)) {
			assertEquals(1, StoredRuns.count(database, "SELECT COUNT(*) FROM simulation_run"));
			assertEquals(1, StoredRuns.count(database, "SELECT COUNT(*) FROM simulation_parameters"));
		}
	}

	@Test
	void theResultsOfARunSurviveACrashRightAfterTheyAreStored() throws Exception {
		String url = crashAfter("end");

		try (Database database = StoredRuns.open(url)) {
			Map<String, Object> run = StoredRuns.select(database, "SELECT * FROM simulation_run").get(0);
			assertTrue(run.get("time_ended") != null, "the end is there");
			assertEquals(6, StoredRuns.count(database, "SELECT COUNT(*) FROM machine_result"));
			assertEquals((long) (Integer) run.get("generated_packages"),
					StoredRuns.count(database, "SELECT COUNT(*) FROM run_package"));
		}
	}

	/** Runs {@link Writer} in a Java process of its own and returns the database it wrote. */
	private String crashAfter(String step) throws Exception {
		String url = "jdbc:h2:file:" + directory.resolve(step).toString().replace('\\', '/')
				+ ";DB_CLOSE_ON_EXIT=FALSE";
		// The class path is long; an argument file keeps it clear of command-line limits.
		Path arguments = directory.resolve(step + ".args");
		Files.writeString(arguments,
				"-cp \"" + System.getProperty("java.class.path").replace('\\', '/') + "\"", StandardCharsets.UTF_8);
		Path output = directory.resolve(step + ".log");
		Process process = new ProcessBuilder(List.of(
				System.getProperty("java.home") + File.separator + "bin" + File.separator + "java",
				"@" + arguments, Writer.class.getName(), step, url))
				.redirectErrorStream(true).redirectOutput(output.toFile()).start();
		assertTrue(process.waitFor(60, TimeUnit.SECONDS), "the writer did not finish");
		assertEquals(Writer.CRASHED, process.exitValue(), Files.readString(output));
		return url;
	}

	/** Stores a run, or a run and its results, and halts the virtual machine. */
	public static final class Writer {

		static final int CRASHED = 42;

		public static void main(String[] args) throws Exception {
			Database database = StoredRuns.open(args[1]);
			RunStore store = new RunStore(database);
			RunParameters parameters = StoredRuns.parameters(60, 1, "1.0");
			long id = store.create(parameters, Instant.now());
			if (args[0].equals("end")) {
				SimulationEngine engine = StoredRuns.simulate(parameters);
				store.finish(id, Instant.now(), 5, engine.results(), engine.packages());
			}
			// No shutdown hooks, no closing: nothing more is written.
			Runtime.getRuntime().halt(CRASHED);
		}
	}
}
