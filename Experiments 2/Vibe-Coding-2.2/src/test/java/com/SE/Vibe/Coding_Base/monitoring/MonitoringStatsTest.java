package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.SE.Vibe.Coding_Base.ingestion.IngestService;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.context.annotation.Primary;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:statstest;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
@Import(MonitoringStatsTest.FixedClock.class)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class MonitoringStatsTest {

	static final LocalDate TODAY = LocalDate.of(2026, 12, 6);

	@TestConfiguration
	static class FixedClock {
		@Bean
		@Primary
		Clock fixedClock() {
			return Clock.fixed(Instant.parse("2026-12-06T12:00:00Z"), ZoneId.of("UTC"));
		}
	}

	static final String GRIPPER1 = "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/internal/";
	static final String GRIPPER2 = "PLC/Island 1/VacuumGripper/VacuumGripper02/measurements/internal/";
	static final String HIGHBAY = "PLC/Island 1/HighBay/HighBay01/measurements/internal/";

	@Autowired
	IngestService ingest;
	@Autowired
	MonitoringStats stats;
	@Autowired
	GlobalStatsRepository statsRepository;
	@Autowired
	MonitoringMachineRepository machineRepository;
	@Autowired
	MachineRegistry registry;
	@Autowired
	MockMvc mvc;

	private static byte[] bool(boolean v) {
		return ("{\"value\": " + v + "}").getBytes(StandardCharsets.UTF_8);
	}

	private void send(String topic, byte[] payload, int times) {
		for (int i = 0; i < times; i++) {
			ingest.handle(topic, payload);
		}
	}

	private static boolean same(String expected, BigDecimal actual) {
		return new BigDecimal(expected).compareTo(actual) == 0;
	}

	@Test
	void startsAtZeroAndUnknown() {
		assertTrue(same("0", stats.totalCo2()));
		assertTrue(same("0", stats.totalEnergy()));
		assertEquals(-1, stats.healthScore());
		GlobalStats stored = statsRepository.load();
		assertEquals(-1, stored.getHealthScore());
		assertEquals(0.0, stored.getTotalCo2Emissions());
		assertEquals(0.0, stored.getTotalEnergyConsumption());
	}

	@Test
	void theHundredthMessageAddsOneHundredTimesTheFactorsOfItsType() {
		send(GRIPPER1 + "vacuumActValve", bool(true), 99);
		assertEquals(99, stats.count("VacuumGripper01"));
		assertTrue(same("0", stats.totalCo2()));
		assertTrue(same("0", stats.totalEnergy()));
		assertEquals(0.0, statsRepository.load().getTotalCo2Emissions());

		send(GRIPPER1 + "vacuumActValve", bool(false), 1);
		assertEquals(100, stats.count("VacuumGripper01"));
		assertTrue(same("120", stats.totalCo2()), stats.totalCo2().toString());
		assertTrue(same("0.12", stats.totalEnergy()), stats.totalEnergy().toString());
		GlobalStats stored = statsRepository.load();
		assertEquals(120.0, stored.getTotalCo2Emissions());
		assertEquals(0.12, stored.getTotalEnergyConsumption(), 1e-12);
	}

	@Test
	void otherTypesUseTheirOwnFactorsAndCountersAreIndependent() {
		send(HIGHBAY + "highbayActUp", bool(true), 100);
		assertTrue(same("140", stats.totalCo2()));
		assertTrue(same("0.6", stats.totalEnergy()));
		send(GRIPPER1 + "vacuumActValve", bool(true), 60);
		send(GRIPPER2 + "vacuumActValve", bool(true), 60);
		assertEquals(60, stats.count("VacuumGripper01"));
		assertEquals(60, stats.count("VacuumGripper02"));
		assertTrue(same("140", stats.totalCo2())); // neither gripper reached 100
		send(GRIPPER2 + "vacuumActValve", bool(true), 40);
		assertTrue(same("260", stats.totalCo2())); // 140 + 100 x 1.2
		assertTrue(same("0.72", stats.totalEnergy())); // 0.6 + 100 x 0.0012
	}

	@Test
	void totalsDoNotDriftAfterManySteps() {
		send(HIGHBAY + "highbayActUp", bool(true), 3000); // 30 steps of 100 x 1.4 g and 100 x 0.006 kWh
		assertTrue(same("4200", stats.totalCo2()));
		assertTrue(same("18", stats.totalEnergy()));
	}

	@Test
	void validUnlistedAndInvalidExecutingMessagesCountButOthersDoNot() {
		send(HIGHBAY + "highbayActUp", bool(true), 1); // valid
		ingest.handle(HIGHBAY + "command", "{\"value\": \"any\"}".getBytes(StandardCharsets.UTF_8)); // unlisted: counts
		ingest.handle(HIGHBAY + "isExecuting", "not json".getBytes(StandardCharsets.UTF_8)); // I-3: counts
		assertEquals(3, stats.count("HighBay01"));
		ingest.handle(HIGHBAY + "highbayActUp", "{\"value\": \"yes\"}".getBytes(StandardCharsets.UTF_8)); // wrong type
		ingest.handle(HIGHBAY + "highbayActUp", "garbage".getBytes(StandardCharsets.UTF_8)); // not JSON
		ingest.handle(HIGHBAY + "command", "{}".getBytes(StandardCharsets.UTF_8)); // no value
		ingest.handle("PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting", bool(true)); // unregistered
		ingest.handle("PLC/Island 1/events/received/message", bool(true)); // island level
		assertEquals(3, stats.count("HighBay01"));
		assertEquals(0, stats.count("PunchingMachine01"));
	}

	@Test
	void statsEndpointServesTheNewTotals() throws Exception {
		send(GRIPPER1 + "vacuumActValve", bool(true), 100);
		mvc.perform(get("/api/stats"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.totalCo2Emissions").value(120.0))
				.andExpect(jsonPath("$.totalEnergyConsumption").value(0.12))
				.andExpect(jsonPath("$.healthScore").value(-1));
	}

	@Test
	void healthIsRecomputedWhenMaintenanceDatesAreApplied() throws Exception {
		stats.applyMaintenance("HighBay01", TODAY.minusDays(10).toString(), TODAY.plusDays(10).toString());
		assertEquals(50, stats.healthScore());
		assertEquals(50, statsRepository.load().getHealthScore());
		MonitoringMachine stored = machineRepository.findAllInLineOrder().stream()
				.filter(m -> m.getMachineId().equals("HighBay01")).findFirst().orElseThrow();
		assertEquals(TODAY.minusDays(10).toString(), stored.getLastMaintenance());
		assertEquals(TODAY.plusDays(10).toString(), stored.getMaintenanceDue());
		mvc.perform(get("/api/stats")).andExpect(jsonPath("$.healthScore").value(50));
	}

	@Test
	void healthIsRecomputedOnEveryStateChange() {
		stats.applyMaintenance("HighBay01", TODAY.minusDays(1).toString(), TODAY.plusDays(9).toString()); // 90
		assertEquals(90, stats.healthScore());
		ingest.handle(HIGHBAY + "isExecuting", "not json".getBytes(StandardCharsets.UTF_8)); // ERROR
		assertEquals(25, stats.healthScore());
		assertEquals(25, statsRepository.load().getHealthScore());
		ingest.handle(HIGHBAY + "isExecuting", bool(true)); // RUNNING
		assertEquals(90, stats.healthScore());
		// another machine without dates changes state: score unchanged
		ingest.handle(GRIPPER1 + "isExecuting", bool(true));
		assertEquals(90, stats.healthScore());
	}

	@Test
	void healthIsOnlyRecomputedAtTheNamedEvents() {
		stats.applyMaintenance("HighBay01", TODAY.minusDays(10).toString(), TODAY.plusDays(10).toString());
		assertEquals(50, stats.healthScore());
		// dates changed behind the method's back, then messages that do not change a state
		MonitoringMachine live = registry.machines().stream().filter(m -> m.getMachineId().equals("HighBay01"))
				.findFirst().orElseThrow();
		live.setLastMaintenance(TODAY.minusDays(1).toString());
		send(HIGHBAY + "highbayActUp", bool(true), 5);
		assertEquals(50, stats.healthScore());
		ingest.handle(HIGHBAY + "isExecuting", bool(true)); // a state change recomputes
		assertEquals(91, stats.healthScore()); // d = 1 day, D = 11 days -> round(100 x (1 - 1/11)) = 91
	}

	@Test
	void invalidMaintenanceDatesAreRejected() {
		assertThrows(IllegalArgumentException.class, () -> stats.applyMaintenance("HighBay01", "yesterday", "Unknown"));
		assertThrows(IllegalArgumentException.class, () -> stats.applyMaintenance("HighBay01", "Never", "tomorrow"));
		assertThrows(IllegalArgumentException.class, () -> stats.applyMaintenance("Nope01", "Never", "Unknown"));
		assertEquals(-1, stats.healthScore());
	}

	@Test
	void countsAreLoggedOnlyWhileTheyChange() {
		assertFalse(stats.logCounts()); // nothing counted yet
		send(HIGHBAY + "highbayActUp", bool(true), 2);
		assertTrue(stats.logCounts());
		assertFalse(stats.logCounts()); // unchanged since the last log
		send(HIGHBAY + "highbayActUp", bool(false), 1);
		assertTrue(stats.logCounts());
	}
}
