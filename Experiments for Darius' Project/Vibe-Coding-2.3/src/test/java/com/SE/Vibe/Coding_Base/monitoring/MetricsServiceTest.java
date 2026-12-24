package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class MetricsServiceTest {

	StatsService stats;
	GlobalStatsRepository statsRepository;
	MetricsService metrics;
	MachineRegistry registry;

	@BeforeEach
	void setUp() {
		var db = new org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder()
				.setType(org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType.H2)
				.setName("m-" + java.util.UUID.randomUUID()).addScript("schema.sql").build();
		var jdbc = new org.springframework.jdbc.core.JdbcTemplate(db);
		statsRepository = new GlobalStatsRepository(jdbc);
		stats = new StatsService(statsRepository);
		stats.reset();
		metrics = new MetricsService(stats);
		registry = RegistryTestSupport.registry("config/machines.json", 1);
	}

	private MonitoringMachine machine(String id) {
		return registry.findAllInLineOrder().stream().filter(m -> m.getMachineId().equals(id)).findFirst().orElseThrow();
	}

	private void accept(String id, int times) {
		for (int i = 0; i < times; i++) {
			metrics.onAccepted(machine(id), "sig");
		}
	}

	@Test
	void startsAtZeroAndUnknown() {
		assertEquals(0.0, stats.snapshot().getTotalCo2Emissions());
		assertEquals(0.0, stats.snapshot().getTotalEnergyConsumption());
		assertEquals(-1, stats.snapshot().getHealthScore());
		assertTrue(metrics.counts().isEmpty());
	}

	@Test
	void totalsDoNotChangeBeforeTheHundredthMessage() {
		accept("VacuumGripper01", 99);
		assertEquals(99L, metrics.counts().get("VacuumGripper01"));
		assertEquals(0.0, stats.snapshot().getTotalCo2Emissions());
		assertEquals(0.0, stats.snapshot().getTotalEnergyConsumption());
	}

	@Test
	void hundredthGripperMessageAdds120gAnd0_12kWh() {
		accept("VacuumGripper01", 100);
		assertEquals(120.0, stats.snapshot().getTotalCo2Emissions(), 1e-9);
		assertEquals(0.12, stats.snapshot().getTotalEnergyConsumption(), 1e-9);
		accept("VacuumGripper01", 99);
		assertEquals(120.0, stats.snapshot().getTotalCo2Emissions(), 1e-9);
		accept("VacuumGripper01", 1);
		assertEquals(240.0, stats.snapshot().getTotalCo2Emissions(), 1e-9);
	}

	@Test
	void eachTypeUsesItsOwnFactors() {
		accept("ConveyorBelt01", 100);   // 0.8 g, 0.001 kWh per event
		accept("HighBay01", 100);        // 1.4, 0.006
		accept("MultiProcessing01", 100); // 2.2, 0.015
		accept("SortingLine01", 100);    // 1.0, 0.0015
		assertEquals(80 + 140 + 220 + 100, stats.snapshot().getTotalCo2Emissions(), 1e-9);
		assertEquals(0.1 + 0.6 + 1.5 + 0.15, stats.snapshot().getTotalEnergyConsumption(), 1e-9);
	}

	@Test
	void countersArePerMachine() {
		accept("VacuumGripper01", 60);
		accept("VacuumGripper02", 60);
		assertEquals(Map.of("VacuumGripper01", 60L, "VacuumGripper02", 60L), metrics.counts());
		assertEquals(0.0, stats.snapshot().getTotalCo2Emissions());
	}

	@Test
	void totalsAreStoredForTheApi() {
		accept("HighBay01", 100);
		stats.setHealthScore(42);
		GlobalStats stored = statsRepository.find();
		assertEquals(140.0, stored.getTotalCo2Emissions(), 1e-9);
		assertEquals(0.6, stored.getTotalEnergyConsumption(), 1e-9);
		assertEquals(42, stored.getHealthScore());
	}

	@Test
	void logLinesAppearOnlyWhileCountsChange() {
		assertTrue(metrics.takeLogLines().isEmpty());
		accept("HighBay01", 3);
		accept("ConveyorBelt01", 1);
		List<String> lines = metrics.takeLogLines();
		assertEquals(List.of("Accepted messages ConveyorBelt01: 1", "Accepted messages HighBay01: 3"), lines);
		assertTrue(metrics.takeLogLines().isEmpty(), "quiet period logs nothing");
		accept("HighBay01", 1);
		assertEquals(2, metrics.takeLogLines().size());
	}
}
