package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.ingestion.AcceptedMessageListener;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class HealthScoreServiceTest {

	static final LocalDate TODAY = LocalDate.of(2026, 6, 15);
	static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting";
	static final String VALVE = "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumActValve";

	MonitoringMachineRepository repo;
	GlobalStatsRepository statsRepo;
	MachineRegistry registry;
	StatsService stats;
	HealthScoreService health;
	MessageProcessor processor;
	Clock clock = Clock.fixed(TODAY.atTime(12, 0).atZone(ZoneId.systemDefault()).toInstant(), ZoneId.systemDefault());

	@BeforeEach
	void setUp() {
		var db = new org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder()
				.setType(org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType.H2)
				.setName("h-" + java.util.UUID.randomUUID()).addScript("schema.sql").build();
		var jdbc = new org.springframework.jdbc.core.JdbcTemplate(db);
		repo = new MonitoringMachineRepository(jdbc);
		statsRepo = new GlobalStatsRepository(jdbc);
		registry = new MachineRegistry("config/machines.json", repo, new java.util.Random(1));
		registry.register();
		stats = new StatsService(statsRepo);
		stats.reset();
		health = new HealthScoreService(registry, repo, stats, clock);
		processor = new MessageProcessor(registry, repo, List.<AcceptedMessageListener>of(), List.of(health));
	}

	private void send(String topic, String payload) {
		processor.process(topic, payload.getBytes(StandardCharsets.UTF_8));
	}

	@Test
	void unknownWithoutDates() {
		health.recompute();
		assertEquals(-1, statsRepo.find().getHealthScore());
	}

	@Test
	void applyingDatesWritesThemAndRecomputes() {
		health.applyMaintenanceDates("ConveyorBelt01", TODAY.minusDays(10), TODAY.plusDays(10));
		var belt = registry.findAllInLineOrder().get(2);
		assertEquals(TODAY.minusDays(10).toString(), belt.getLastMaintenance());
		assertEquals(TODAY.plusDays(10).toString(), belt.getMaintenanceDue());
		assertEquals(50, stats.snapshot().getHealthScore());
		assertEquals(50, statsRepo.find().getHealthScore());
		var stored = repo.findAll().stream().filter(m -> m.getMachineId().equals("ConveyorBelt01")).findFirst().orElseThrow();
		assertEquals(TODAY.minusDays(10).toString(), stored.getLastMaintenance());
	}

	@Test
	void nullDatesMeanNeverAndUnknown() {
		health.applyMaintenanceDates("ConveyorBelt01", TODAY, TODAY.plusDays(5));
		health.applyMaintenanceDates("ConveyorBelt01", null, null);
		var belt = registry.findAllInLineOrder().get(2);
		assertEquals("Never", belt.getLastMaintenance());
		assertEquals("Unknown", belt.getMaintenanceDue());
		assertEquals(-1, stats.snapshot().getHealthScore());
	}

	@Test
	void meanOfSeveralMachines() {
		health.applyMaintenanceDates("ConveyorBelt01", TODAY.minusDays(10), TODAY.plusDays(10)); // 50
		health.applyMaintenanceDates("HighBay01", TODAY.minusDays(5), TODAY.plusDays(15));       // 75
		assertEquals(63, stats.snapshot().getHealthScore());
	}

	@Test
	void unknownMachineIsRejected() {
		assertThrows(IllegalArgumentException.class, () -> health.applyMaintenanceDates("Nope01", TODAY, TODAY.plusDays(1)));
	}

	@Test
	void stateChangeRecomputesWithTheErrorCap() {
		health.applyMaintenanceDates("ConveyorBelt01", TODAY, TODAY.plusDays(30)); // 100
		assertEquals(100, stats.snapshot().getHealthScore());
		send(BELT, "not json"); // ERROR
		assertEquals(25, stats.snapshot().getHealthScore());
		send(BELT, "{\"value\": true}"); // RUNNING
		assertEquals(100, stats.snapshot().getHealthScore());
	}

	@Test
	void aMessageThatDoesNotChangeTheStateDoesNotRecompute() {
		health.applyMaintenanceDates("ConveyorBelt01", TODAY, TODAY.plusDays(30));
		// age the machine behind the service's back: only a recompute event can pick this up
		registry.findAllInLineOrder().get(2).setLastMaintenance(TODAY.minusDays(15).toString());
		send(VALVE, "{\"value\": true}");
		assertEquals(100, stats.snapshot().getHealthScore(), "no state change, no recompute");
		send(BELT, "{\"value\": true}"); // state change
		assertEquals(67, stats.snapshot().getHealthScore(), "15 of 45 days elapsed");
	}

	@Test
	void passingOfTimeAloneDoesNotChangeTheScore() {
		health.applyMaintenanceDates("ConveyorBelt01", TODAY, TODAY.plusDays(30));
		MachineRegistry r = registry;
		// a later clock is only read when an event happens
		Clock later = Clock.fixed(Instant.from(TODAY.plusDays(15).atTime(1, 0).atZone(ZoneId.systemDefault())), ZoneId.systemDefault());
		HealthScoreService other = new HealthScoreService(r, repo, stats, later);
		assertEquals(100, stats.snapshot().getHealthScore());
		other.recompute();
		assertEquals(50, stats.snapshot().getHealthScore());
	}
}
