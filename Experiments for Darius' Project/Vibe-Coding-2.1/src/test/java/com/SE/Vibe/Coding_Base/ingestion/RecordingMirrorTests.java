package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.Arrays;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStatsRepository;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MessageMetrics;
import com.SE.Vibe.Coding_Base.monitoring.MachineRepository;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * SRS AC-1, AC-2 and PER-1: all of M-1 through the real processor and database gives Table 7.1 and the
 * expected metrics, much faster than it was recorded. Uses its own database and context because it changes
 * the machines.
 */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:recording;DB_CLOSE_DELAY=-1")
class RecordingMirrorTests {

	/** Topic and quoted payload, the first two fields of a record of M-1. */
	private static final Pattern RECORD = Pattern.compile("^([^,]*),\"((?:[^\"]|\"\")*)\",.*");

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private MachineRegistry registry;

	@Autowired
	private MachineRepository repository;

	@Autowired
	private ObjectMapper mapper;

	@Autowired
	private MessageMetrics metrics;

	@Autowired
	private GlobalStatsRepository statsRepository;

	@Test
	void mirrorsOnePassOfTheRecording() throws IOException {
		List<MonitoringMachine> live = registry.machines();
		MachineState[] states = live.stream().map(MonitoringMachine::getState).toArray(MachineState[]::new);
		int[] stateChanges = new int[6];
		int[] runningPhases = new int[6];

		List<String> lines = Files.readAllLines(Path.of("material/simple_process.csv"), StandardCharsets.UTF_8);
		assertEquals(31_911, lines.size());
		long start = System.nanoTime();
		for (String line : lines) {
			Matcher record = RECORD.matcher(line);
			assertTrue(record.matches(), line);
			processor.handle(record.group(1), record.group(2).replace("\"\"", "\"").getBytes(StandardCharsets.UTF_8));
			for (int i = 0; i < 6; i++) {
				MachineState state = live.get(i).getState();
				if (state != states[i]) {
					stateChanges[i]++;
					runningPhases[i] += state == MachineState.RUNNING ? 1 : 0;
					states[i] = state;
				}
			}
		}

		Duration taken = Duration.ofNanos(System.nanoTime() - start);

		// PER-1: the 226 s of the recording must take far less; its busiest second holds 416 messages.
		assertTrue(taken.compareTo(Duration.ofSeconds(30)) < 0, () -> "processing took " + taken);
		assertEquals(List.of(374L, 11368L, 117L, 6080L, 538L, 13407L), List.copyOf(metrics.counts().values()));
		assertEquals(new GlobalStats(-1, 41_000.00, 109.21), statsRepository.get());
		assertEquals(Arrays.toString(new int[] { 4, 22, 4, 7, 4, 8 }), Arrays.toString(stateChanges));
		assertEquals(Arrays.toString(new int[] { 1, 7, 1, 2, 1, 2 }), Arrays.toString(runningPhases));
		Table71.assertMachines(repository.findAllInLineOrder(), mapper);
	}
}
