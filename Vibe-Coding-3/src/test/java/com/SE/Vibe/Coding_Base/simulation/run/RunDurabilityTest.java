package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.Runs.count;
import static com.SE.Vibe.Coding_Base.simulation.run.Runs.row;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.persistence.Database;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

/**
 * What the store has confirmed must survive the process dying the next moment: a start before it is
 * answered, an end before the run stops being flagged as running. A second Java process stores and then
 * halts at once; what the file holds is then read here.
 */
class RunDurabilityTest {

	@TempDir
	Path directory;

	/** Runs the writer in a process of its own and returns the ID it was given. */
	private long storeAndCrash(String what) throws IOException, InterruptedException {
		String launcher = System.getProperty("java.home") + File.separator + "bin" + File.separator + "java";
		Path output = directory.resolve("writer.log");
		Process writer = new ProcessBuilder(launcher, "-cp", System.getProperty("java.class.path"),
				CrashingWriter.class.getName(), directory.toString(), what)
				.redirectErrorStream(true).redirectOutput(output.toFile()).start();
		assertTrue(writer.waitFor(60, TimeUnit.SECONDS), "the writer did not end");
		List<String> lines = Files.readAllLines(output, StandardCharsets.ISO_8859_1);
		assertEquals(CrashingWriter.HALTED, writer.exitValue(), String.join("\n", lines));
		return lines.stream().filter(line -> line.startsWith("id "))
				.map(line -> Long.parseLong(line.substring(3))).findFirst().orElseThrow();
	}

	@Test
	void aConfirmedStartSurvivesACrashAtOnceAndItsIdIsNeverGivenAgain() throws Exception {
		List<Long> ids = new ArrayList<>();
		for (int i = 0; i < 3; i++) {
			ids.add(storeAndCrash("start"));
		}

		try (Database database = Runs.fileDatabase(directory)) {
			for (long id : ids) {
				assertNull(row(database, "SELECT * FROM simulation_run WHERE id = ?", id).get("time_ended"));
			}
			assertEquals(3, count(database, "simulation_parameters"));
			long next = new RunStore(database).insertStarted(Runs.parameters(10, 1, "3.0"), Instant.now());
			assertTrue(ids.get(0) < ids.get(1) && ids.get(1) < ids.get(2) && ids.get(2) < next,
					ids + " then " + next);
		}
	}

	@Test
	void aStoredEndSurvivesACrashAtOnce() throws Exception {
		long id = storeAndCrash("end");

		try (Database database = Runs.fileDatabase(directory)) {
			assertNotNull(row(database, "SELECT * FROM simulation_run WHERE id = ?", id).get("time_ended"));
			assertEquals(6, count(database, "machine_result"));
			assertEquals(4, count(database, "run_package"));
		}
	}
}
