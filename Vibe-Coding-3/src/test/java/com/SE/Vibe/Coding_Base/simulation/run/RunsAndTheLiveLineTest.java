package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.DirtiesContext;

/** SRS ING-9: a run never reads or changes a live twin, and ingestion goes on during one. */
@SpringBootTest
@DirtiesContext
class RunsAndTheLiveLineTest {

	@Autowired
	private RunService runs;

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private TwinRegistry registry;

	@Autowired
	private Database database;

	@Test
	void aRunChangesNoLiveTwinAndMessagesGoOnChangingThem() {
		process("HighBay01", "highbaySensHorizontalEncoderCounter", "780");
		await("the snapshot", () -> Runs.count(database, "machine_snapshot") == 1);
		List<Twin> before = registry.all();

		// A whole run, which goes through every state of the model.
		runs.start(Runs.parameters(60, 500, "1.0"));
		await("the run to end", () -> !runs.status().running());

		assertEquals(before, registry.all(), "the run changed a live twin");
		assertEquals(1, Runs.count(database, "machine_snapshot"), "the run stored a live twin");

		// And during a run, messages work as ever.
		runs.start(Runs.parameters(600, 1, "1.0"));
		long applied = processor.counts().applied();
		process("SortingLine01", "isExecuting", "true");
		process("HighBay01", "highbaySensHorizontalEncoderCounter", "781");

		assertEquals(applied + 2, processor.counts().applied());
		assertEquals("RUNNING", registry.get(Machine.SORTING_LINE_01).state().name());
		assertEquals(781L, registry.get(Machine.HIGH_BAY_01).attribute("horizontal"));
		for (Machine machine : List.of(Machine.VACUUM_GRIPPER_01, Machine.VACUUM_GRIPPER_02,
				Machine.CONVEYOR_BELT_01, Machine.MULTI_PROCESSING_01)) {
			assertEquals(before.get(machine.ordinal()), registry.get(machine), machine.machineName());
		}
		assertTrue(runs.status().running());
		runs.stopRun();
	}

	/** From the live side a run knows only which machines there are. */
	@Test
	void theSimulationImportsNothingElseOfTheLiveSide() throws IOException {
		Pattern allowed = Pattern.compile("import (static )?com\\.SE\\.Vibe\\.Coding_Base\\."
				+ "(simulation\\..*|twin\\.(Machine|MachineState)(\\.\\w+)?|persistence\\.Database);");
		List<String> offences = new ArrayList<>();
		List<Path> files;
		try (Stream<Path> paths = Files.walk(Path.of("src/main/java/com/SE/Vibe/Coding_Base/simulation"))) {
			files = paths.filter(file -> file.toString().endsWith(".java")).toList();
		}
		for (Path file : files) {
			for (String line : Files.readAllLines(file)) {
				boolean ownCode = line.startsWith("import ") && line.contains("com.SE.Vibe.Coding_Base");
				if (ownCode && !allowed.matcher(line.strip()).matches()
						|| line.contains("TwinRegistry") || line.contains("machine_snapshot")) {
					offences.add(file.getFileName() + ": " + line.strip());
				}
			}
		}

		assertTrue(files.size() > 10, "sources not found");
		assertEquals(List.of(), offences);
	}

	private void process(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
