package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.RunTestSupport.*;
import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

/** The action logs as the run service stores and returns them (SIM-7, PER-5). */
class SimulationLogRunTest {

	private SimulationService service;

	@BeforeEach
	void setUp() {
		service = service();
	}

	@AfterEach
	void tearDown() {
		service.shutdown();
	}

	private static List<String> texts(List<String> lines) {
		return lines.stream().map(l -> l.substring(24)).toList();
	}

	@Test
	void ac6HasExactlyTwoToolSwapLinesInTheSortingLineLog() {
		SimulationView v = awaitEnd(service, start(service, AC6.replace("\"simulationSpeed\":10", "\"simulationSpeed\":200")).simulationId(), 20_000);
		List<String> sorting = texts(slot(v, "sortingLine").actionLog());
		assertEquals(List.of("Tool swap to red for workpiece 1 (+500 ms)", "Tool swap to blue for workpiece 3 (+500 ms)"),
				sorting.stream().filter(l -> l.startsWith("Tool swap")).toList());
		assertEquals("Slot finished: 5/5 workpieces", sorting.get(sorting.size() - 1));
		List<String> highBay = texts(slot(v, "highBay").actionLog());
		assertEquals(3, highBay.stream().filter(l -> l.startsWith("Colour surcharge for blue workpiece")).count());
		assertEquals("Slot finished: 5/5 workpieces", highBay.get(highBay.size() - 1));
		assertTrue(highBay.stream().noneMatch(l -> l.startsWith("Tool swap")));
	}

	@Test
	void everyLineHasATimestampInBackendLocalTime() {
		SimulationView v = awaitEnd(service, start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).simulationId(), 10_000);
		for (var m : v.simMachines()) {
			assertFalse(m.actionLog().isEmpty(), m.slotKey());
			for (String line : m.actionLog()) {
				assertTrue(line.matches("\\d{4}-\\d\\d-\\d\\d \\d\\d:\\d\\d:\\d\\d\\.\\d{3} .+"), line);
			}
		}
	}

	@Test
	void unstartedSlotsHaveAnEmptyLog() {
		String json = AC5.replace("\"allMachines\":true", "\"allMachines\":true,\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":100");
		SimulationView v = awaitEnd(service, start(service, json).simulationId(), 10_000);
		assertFalse(slot(v, "sortingLine").actionLog().isEmpty());
		assertEquals(List.of(), slot(v, "highBay").actionLog());
		assertEquals(List.of(), slot(v, "conveyorBelt").actionLog());
		SimulationView created = start(service, AC5);
		assertEquals(List.of(), slot(created, "multiProcessing").actionLog(), "empty array, not null");
		awaitEnd(service, created.simulationId(), 10_000);
	}

	@Test
	void failureLinesOfARunThatRunsOutOfRetries() {
		String json = "{\"simulationName\":\"AC-8\",\"allMachines\":false,\"machineKeys\":\"conveyorBelt\",\"simulationSpeed\":1000,"
				+ "\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":0,\"maxRetriesPerPackage\":2,"
				+ "\"errorRecoveryTimeSec\":10,\"redPackagesCount\":1,\"bluePackagesCount\":0}";
		SimulationView v = awaitEnd(service, start(service, json).simulationId(), 10_000);
		List<String> lines = texts(slot(v, "conveyorBelt").actionLog());
		assertEquals(7, lines.size(), lines.toString());
		assertEquals("Retry 1 of 2 for workpiece 1", lines.get(1));
		assertEquals("Retry 2 of 2 for workpiece 1", lines.get(3));
		assertTrue(lines.get(5).startsWith("Fatal error: "));
		assertTrue(lines.get(5).endsWith(v.failureReason().substring("conveyorBelt: ".length())));
		assertEquals("Slot ended: 0/1 workpieces", lines.get(6));
	}

	@Test
	void quietRunsHaveNoWorkpieceOrStateLines() {
		SimulationView v = awaitEnd(service, start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).simulationId(), 10_000);
		for (var m : v.simMachines()) {
			assertEquals(List.of(), texts(m.actionLog()).stream().filter(l -> l.startsWith("State ") || l.contains(" started")).toList());
		}
	}

	@Test
	void aVerboseLogOverFourHundredLinesIsReturnedAsTheWindow() {
		// 1,000 workpieces x (1 started + 6 states) + 1 end line = 7,001 lines
		String json = "{\"simulationName\":\"V\",\"allMachines\":false,\"machineKeys\":\"vacuumGripper-1\",\"simulationSpeed\":10000,"
				+ "\"redPackagesCount\":500,\"bluePackagesCount\":500,\"verboseLog\":true}";
		SimulationView v = awaitEnd(service, start(service, json).simulationId(), 20_000);
		List<String> log = slot(v, "vacuumGripper-1").actionLog();
		assertEquals(400, log.size());
		assertEquals("6602 lines skipped", log.get(0), "7,001 lines in total minus 399");
		assertEquals(1, log.stream().filter(l -> l.contains("lines skipped")).count());
		assertTrue(log.get(399).endsWith("Slot finished: 1000/1000 workpieces"));
		assertTrue(log.get(398).endsWith("State FINALIZING"));
		// the window is what the database holds: reading again gives the same
		assertEquals(log, service.get(v.simulationId()).simMachines().get(0).actionLog());
	}

	@Test
	void theListHasNoLogsAndTheDetailsHaveThem() {
		SimulationView v = awaitEnd(service, start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).simulationId(), 10_000);
		assertNull(service.list().get(0).simMachines());
		assertNotNull(service.get(v.simulationId()).simMachines().get(0).actionLog());
	}

	@Test
	void theLogOfARunningSlotGrowsInTheStoredRun() throws Exception {
		String json = "{\"simulationName\":\"G\",\"allMachines\":false,\"machineKeys\":\"conveyorBelt\",\"simulationSpeed\":50,"
				+ "\"redPackagesCount\":20,\"bluePackagesCount\":20,\"verboseLog\":true}";
		SimulationView v = start(service, json);
		int last = 0;
		int growth = 0;
		long end = System.nanoTime() + 8_000_000_000L;
		while (System.nanoTime() < end && growth < 3) {
			int size = service.get(v.simulationId()).simMachines().get(0).actionLog().size();
			if (size > last) {
				growth++;
				last = size;
			}
			Thread.sleep(100);
		}
		assertTrue(growth >= 3, "the stored log should grow while the slot runs");
		service.stop(v.simulationId());
	}
}
