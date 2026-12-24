package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.monitoring.*;
import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;

/** AC-2 (totals after one recorded pass) and PER-1 (throughput without loss). */
class MetricsAcceptanceTest {

	/** Accepted-message count of every machine in the recorded pass (31,884 of 31,911 messages). */
	static final Map<String, Long> RECORDED_COUNTS = Map.of("ConveyorBelt01", 117L, "HighBay01", 13407L,
			"MultiProcessing01", 538L, "SortingLine01", 374L, "VacuumGripper01", 11368L, "VacuumGripper02", 6080L);

	private record Wiring(MonitoringMachineRepository machines, GlobalStatsRepository statsRepo, StatsService stats,
			MetricsService metrics, MessageProcessor processor) {
	}

	private static Wiring wire() {
		var db = new EmbeddedDatabaseBuilder().setType(EmbeddedDatabaseType.H2).setName("acc-" + java.util.UUID.randomUUID())
				.addScript("schema.sql").build();
		var jdbc = new JdbcTemplate(db);
		var machines = new MonitoringMachineRepository(jdbc);
		var registry = new MachineRegistry("config/machines.json", machines, new java.util.Random(1));
		registry.register();
		var statsRepo = new GlobalStatsRepository(jdbc);
		var stats = new StatsService(statsRepo);
		stats.reset();
		var metrics = new MetricsService(stats);
		var health = new HealthScoreService(registry, machines, stats, Clock.systemDefaultZone());
		var processor = new MessageProcessor(registry, machines, List.<AcceptedMessageListener>of(metrics), List.of(health));
		return new Wiring(machines, statsRepo, stats, metrics, processor);
	}

	@Test
	void ac2_recordedPassGivesTheTotals() throws Exception {
		Wiring w = wire();
		for (String[] r : RecordedPassTest.readRecords()) {
			w.processor().process(r[0], r[1].getBytes(StandardCharsets.UTF_8));
		}
		assertEquals(RECORDED_COUNTS, w.metrics().counts());
		GlobalStats s = w.statsRepo().find();
		assertEquals(41000.00, s.getTotalCo2Emissions(), 0.005);
		assertEquals(109.21, s.getTotalEnergyConsumption(), 0.0005);
		assertEquals(-1, s.getHealthScore());
	}

	@Test
	void per1_ingestKeepsUpWithTheRecordedRateWithoutLoss() throws Exception {
		Wiring w = wire();
		List<String[]> records = RecordedPassTest.readRecords();
		IngestService ingest = new IngestService(w.processor());
		ingest.start();
		try {
			long start = System.nanoTime();
			for (String[] r : records) {
				ingest.submit(r[0], r[1].getBytes(StandardCharsets.UTF_8));
			}
			long expected = RECORDED_COUNTS.values().stream().mapToLong(Long::longValue).sum();
			AtomicLong seen = new AtomicLong();
			for (int i = 0; i < 3000; i++) {
				seen.set(w.metrics().counts().values().stream().mapToLong(Long::longValue).sum());
				if (seen.get() == expected && ingest.pending() == 0) {
					break;
				}
				Thread.sleep(10);
			}
			double seconds = (System.nanoTime() - start) / 1e9;
			double rate = records.size() / seconds;
			System.out.printf("PER-1: %d messages in %.2f s = %.0f messages/s%n", records.size(), seconds, rate);
			assertEquals(expected, seen.get(), "no accepted message may be lost");
			assertEquals(RECORDED_COUNTS, w.metrics().counts());
			assertTrue(rate > 5 * 416, "rate " + rate + " msg/s must be well above 416 msg/s");
			assertEquals(41000.00, w.statsRepo().find().getTotalCo2Emissions(), 0.005);
		} finally {
			ingest.stop();
		}
	}
}
