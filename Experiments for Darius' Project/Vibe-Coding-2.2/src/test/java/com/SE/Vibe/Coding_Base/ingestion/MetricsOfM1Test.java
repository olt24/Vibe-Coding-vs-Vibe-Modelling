package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor.Outcome;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStatsRepository;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringStats;
import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.DirtiesContext;

/** AC-2 (totals after M-1) and PER-1 (keeping up with the replay), through the real ingest service. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:m1metricstest;DB_CLOSE_DELAY=-1")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class MetricsOfM1Test {

	@Autowired
	IngestService ingest;
	@Autowired
	MonitoringStats stats;
	@Autowired
	MachineRegistry registry;
	@Autowired
	GlobalStatsRepository statsRepository;

	private long totalCount() {
		long sum = 0;
		for (MonitoringMachine m : registry.machines()) {
			sum += stats.count(m.getMachineId());
		}
		return sum;
	}

	@Test
	void ac2AfterOnePassTotalsAreFortyOneThousandGramsAndOneHundredNineKwh() throws IOException {
		List<String[]> records = ReplayOfM1Test.readM1();
		for (String[] r : records) {
			ingest.handle(r[0], r[1].getBytes(StandardCharsets.UTF_8));
		}
		assertEquals(Map.of("ConveyorBelt01", 117L, "HighBay01", 13407L, "MultiProcessing01", 538L,
				"SortingLine01", 374L, "VacuumGripper01", 11368L, "VacuumGripper02", 6080L),
				Map.of("ConveyorBelt01", stats.count("ConveyorBelt01"), "HighBay01", stats.count("HighBay01"),
						"MultiProcessing01", stats.count("MultiProcessing01"), "SortingLine01", stats.count("SortingLine01"),
						"VacuumGripper01", stats.count("VacuumGripper01"), "VacuumGripper02", stats.count("VacuumGripper02")));
		assertEquals(31884, totalCount());
		assertEquals(new BigDecimal("41000.00"), stats.totalCo2().setScale(2, RoundingMode.HALF_UP));
		assertEquals(new BigDecimal("109.21"), stats.totalEnergy().setScale(2, RoundingMode.HALF_UP));
		assertEquals(-1, stats.healthScore());
		GlobalStats stored = statsRepository.load();
		assertEquals(41000.00, stored.getTotalCo2Emissions(), 0.005);
		assertEquals(109.21, stored.getTotalEnergyConsumption(), 0.005);
		assertEquals(-1, stored.getHealthScore());
	}

	@Test
	void per1TheBusiestSecondOfM1IsProcessedWithinOneSecond() throws Exception {
		List<String[]> records = ReplayOfM1Test.readM1();
		Map<Long, List<String[]>> bySecond = new TreeMap<>();
		for (String[] r : records) {
			bySecond.computeIfAbsent((long) Math.floor(Double.parseDouble(r[4])), k -> new ArrayList<>()).add(r);
		}
		List<String[]> busiest = bySecond.values().stream().max(java.util.Comparator.comparingInt(List::size)).orElseThrow();
		assertEquals(416, busiest.size(), "the busiest second of M-1 holds 416 messages");

		MessageProcessor classifier = new TestMachines().processor();
		long expected = busiest.stream()
				.filter(r -> classifier.process(r[0], r[1].getBytes(StandardCharsets.UTF_8)).outcome() == Outcome.ACCEPTED)
				.count();
		assertTrue(expected > 0);

		long start = System.nanoTime();
		for (String[] r : busiest) {
			ingest.enqueue(r[0], r[1].getBytes(StandardCharsets.UTF_8));
		}
		while (totalCount() < expected && System.nanoTime() - start < 10_000_000_000L) {
			Thread.sleep(1);
		}
		long ms = (System.nanoTime() - start) / 1_000_000;
		System.out.println("PER-1: " + busiest.size() + " messages of the busiest second processed in " + ms + " ms");
		assertEquals(expected, totalCount(), "no message lost");
		assertTrue(ms <= 1000, "processing took " + ms + " ms");
	}

	@Test
	void per1AllOfM1ThroughTheQueueAtFullSpeedLosesNothingAndIsFast() throws Exception {
		List<String[]> records = ReplayOfM1Test.readM1();
		long start = System.nanoTime();
		for (String[] r : records) {
			ingest.enqueue(r[0], r[1].getBytes(StandardCharsets.UTF_8));
		}
		while (totalCount() < 31884 && System.nanoTime() - start < 60_000_000_000L) {
			Thread.sleep(2);
		}
		double seconds = (System.nanoTime() - start) / 1e9;
		double rate = records.size() / seconds;
		System.out.printf("PER-1: %d messages through the queue in %.2f s = %.0f messages per second%n",
				records.size(), seconds, rate);
		assertEquals(31884, totalCount(), "every accepted message is counted");
		assertTrue(rate >= 2000, "only " + rate + " messages per second");
	}
}
