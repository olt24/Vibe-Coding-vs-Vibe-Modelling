package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.Test;

import com.SE.Vibe.Coding_Base.config.MachineConfigurationLoader;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;

/** Counting, totals and health score through the real message processor, without a database. */
class MetricsTests {

	private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01";
	private static final String EXECUTING = BELT + "/measurements/internal/isExecuting";
	private static final String COMMAND = BELT + "/events/emitted/command";
	private static final LocalDate TODAY = LocalDate.of(2026, 3, 15);

	private final List<GlobalStats> storedStats = new ArrayList<>();

	private final GlobalStatsRepository statsRepository = new GlobalStatsRepository(null) {

		@Override
		public GlobalStats get() {
			return new GlobalStats(-1, 0, 0);
		}

		@Override
		public void update(GlobalStats stats) {
			storedStats.add(stats);
		}
	};

	private final MachineRepository machineRepository = new MachineRepository(null) {

		@Override
		public void insert(MonitoringMachine machine) {
		}

		@Override
		public void update(MonitoringMachine machine) {
		}
	};

	private final MachineRegistry registry = new MachineRegistry(
			new MachineConfigurationLoader().load(Path.of("config/machines.json")), machineRepository);
	private final GlobalStatsService stats = new GlobalStatsService(statsRepository);
	private final HealthScoreService healthScore = new HealthScoreService(registry, stats,
			Clock.fixed(Instant.parse("2026-03-15T12:00:00Z"), ZoneOffset.UTC));
	private final MaintenanceService maintenance = new MaintenanceService(registry, healthScore);
	private final MessageMetrics metrics = new MessageMetrics(registry, stats, healthScore);
	private final MessageProcessor processor = new MessageProcessor(registry, List.of(metrics));

	private void send(String topic, String payload) {
		processor.handle(topic, payload.getBytes(StandardCharsets.UTF_8));
	}

	private void send(int times, String topic) {
		for (int i = 0; i < times; i++) {
			send(topic, "{\"value\": \"x\"}");
		}
	}

	@Test
	void countsWhatIsAcceptedOnly() {
		send(BELT + "/measurements/input/conveyorActForward", "{\"value\": true}");
		send(COMMAND, "{\"value\": \"x\"}");
		send(EXECUTING, "not json");
		send(BELT + "/measurements/input/conveyorActForward", "{\"value\": 7}");
		send("PLC/Island 1/PunchingMachine/PunchingMachine01/events/emitted/command", "{\"value\": \"x\"}");

		assertEquals(3, metrics.counts().get("ConveyorBelt01"));
		assertEquals(3, metrics.counts().values().stream().mapToLong(Long::longValue).sum());
	}

	@Test
	void addsABlockAtEveryHundredthMessageOfAMachine() {
		send(99, COMMAND);
		assertEquals(new GlobalStats(-1, 0, 0), stats.current());

		send(1, COMMAND);
		assertEquals(new GlobalStats(-1, 80, 0.1), stats.current());
		assertEquals(List.of(stats.current()), storedStats);

		send(200, COMMAND);
		assertEquals(new GlobalStats(-1, 240, 0.3), stats.current());
	}

	@Test
	void countsEveryMachineSeparately() {
		send(60, COMMAND);
		send(60, "PLC/Island 1/HighBay/HighBay01/events/emitted/command");

		assertEquals(new GlobalStats(-1, 0, 0), stats.current());
	}

	@Test
	void setsAndClearsMaintenanceDates() {
		maintenance.setMaintenanceDates("ConveyorBelt01", TODAY.minusDays(10), TODAY.plusDays(20));
		MonitoringMachine belt = registry.findByTopic(BELT).orElseThrow();

		assertEquals("2026-03-05", belt.getLastMaintenance());
		assertEquals("2026-04-04", belt.getMaintenanceDue());
		assertEquals(67, stats.current().healthScore());
		assertEquals(67, storedStats.get(storedStats.size() - 1).healthScore());

		maintenance.setMaintenanceDates("ConveyorBelt01", null, null);

		assertEquals("Never", belt.getLastMaintenance());
		assertEquals("Unknown", belt.getMaintenanceDue());
		assertEquals(-1, stats.current().healthScore());
	}

	@Test
	void rejectsDatesForAnUnknownMachine() {
		assertThrows(IllegalArgumentException.class, () -> maintenance.setMaintenanceDates("Crane01", null, null));
	}

	@Test
	void setsSeveralMachinesAndIgnoresUnregisteredOnes() {
		maintenance.setMaintenanceDates(Map.of(
				"ConveyorBelt01", new MaintenanceService.Dates(TODAY.minusDays(10), TODAY.plusDays(20)),
				"HighBay01", new MaintenanceService.Dates(null, TODAY.plusDays(3)),
				"Crane01", new MaintenanceService.Dates(TODAY, TODAY.plusDays(1))));

		assertEquals("2026-03-05", registry.findByTopic(BELT).orElseThrow().getLastMaintenance());
		MonitoringMachine highBay = registry.findByTopic("PLC/Island 1/HighBay/HighBay01").orElseThrow();
		assertEquals("Never", highBay.getLastMaintenance());
		assertEquals("2026-03-18", highBay.getMaintenanceDue());
		assertEquals(List.of(new GlobalStats(67, 0, 0)), storedStats, "recomputed once");
	}

	@Test
	void recomputesOnEveryStateChange() {
		maintenance.setMaintenanceDates("ConveyorBelt01", TODAY.minusDays(10), TODAY.plusDays(20));

		send(EXECUTING, "not json");
		assertEquals(25, stats.current().healthScore());

		send(EXECUTING, "{\"value\": true}");
		assertEquals(67, stats.current().healthScore());
	}

	@Test
	void logsTheCountsInLineOrderOnlyAfterNewMessages() {
		assertTrue(metrics.changedCounts().isEmpty());

		send(2, COMMAND);

		assertEquals("Accepted messages: SortingLine #1 0, VacuumGripper #1 0, ConveyorBelt #1 2, VacuumGripper #2 0, "
				+ "MultiProcessingwithOven #1 0, HighBay #1 0", metrics.changedCounts().orElseThrow());
		assertTrue(metrics.changedCounts().isEmpty());
	}
}
