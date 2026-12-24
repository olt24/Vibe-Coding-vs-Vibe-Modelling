package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.ingestion.IngestService;
import com.SE.Vibe.Coding_Base.ingestion.MachineChangeListener;
import com.SE.Vibe.Coding_Base.ingestion.StatsChangeListener;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringStats;
import java.lang.reflect.Proxy;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Primary;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.annotation.DirtiesContext;

/** The transfer of maintenance dates to monitoring (SCH-8, MON-6, AC-15) with a fixed clock. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:maintenancetransfertest;DB_CLOSE_DELAY=-1")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class MaintenanceTransferTest {

	static final LocalDateTime NOW = LocalDateTime.of(2027, 6, 15, 10, 0);
	static final LocalDate TODAY = NOW.toLocalDate();
	static final List<String> MACHINE_PUSHES = new ArrayList<>();
	static final List<Integer> SCORE_PUSHES = new ArrayList<>();

	@TestConfiguration
	static class Config {
		@Bean
		@Primary
		Clock fixedClock() {
			return Clock.fixed(NOW.atZone(ZoneId.systemDefault()).toInstant(), ZoneId.systemDefault());
		}

		@Bean
		MachineChangeListener recordingMachines() {
			return (machine, stateChanged) -> MACHINE_PUSHES.add(machine.getMachineId() + ":" + machine.getLastMaintenance() + ":" + machine.getMaintenanceDue());
		}

		@Bean
		StatsChangeListener recordingStats() {
			return (GlobalStats stats) -> SCORE_PUSHES.add(stats.getHealthScore());
		}
	}

	@Autowired
	ScheduleService service;
	@Autowired
	MachineRegistry registry;
	@Autowired
	MonitoringStats stats;
	@Autowired
	IngestService ingest;
	@Autowired
	MaintenanceTransfer transfer;
	@Autowired
	JdbcTemplate jdbc;

	/** The in-memory database outlives the contexts of the tests, so schedules of earlier tests are removed. */
	@BeforeEach
	void emptySchedules() {
		jdbc.update("DELETE FROM schedule");
	}

	private MonitoringMachine machine(String id) {
		return registry.machines().stream().filter(m -> m.getMachineId().equals(id)).findFirst().orElseThrow();
	}

	/** Creates a schedule and saves it (as the edit dialog does), applied or not. */
	private long schedule(String machine, LocalDate start, int every, String unit, boolean applied) {
		Schedule created = service.create(new ScheduleRequest("s", machine, start, 30, "minutes", every, unit));
		service.update(created.id(), new ScheduleUpdate("s", machine, start.atStartOfDay(), 30, "minutes", every, unit, applied, false));
		return created.id();
	}

	@Test
	void ac15ShowsLastMaintenanceTenDaysAgoDueInTwentyDaysAndTheScoreFallsToTheErrorCap() {
		MACHINE_PUSHES.clear();
		SCORE_PUSHES.clear();
		schedule("conveyorBelt", TODAY.minusDays(10), 30, "days", true);
		MonitoringMachine belt = machine("ConveyorBelt01");
		assertEquals(TODAY.minusDays(10).toString(), belt.getLastMaintenance());
		assertEquals(TODAY.plusDays(20).toString(), belt.getMaintenanceDue());
		assertEquals(67, stats.healthScore());
		// changed machines and statistics are pushed
		assertTrue(MACHINE_PUSHES.contains("ConveyorBelt01:" + TODAY.minusDays(10) + ":" + TODAY.plusDays(20)), MACHINE_PUSHES.toString());
		assertTrue(SCORE_PUSHES.contains(67), SCORE_PUSHES.toString());
		// publishing "not json" as in AC-3 puts the machine in ERROR
		ingest.handle("PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting", "not json".getBytes());
		assertEquals(25, stats.healthScore());
		assertTrue(SCORE_PUSHES.contains(25));
	}

	@Test
	void otherMachinesKeepTheirValues() {
		schedule("conveyorBelt", TODAY.minusDays(10), 30, "days", true);
		for (String id : List.of("SortingLine01", "VacuumGripper01", "VacuumGripper02", "MultiProcessing01", "HighBay01")) {
			assertEquals("Never", machine(id).getLastMaintenance(), id);
			assertEquals("Unknown", machine(id).getMaintenanceDue(), id);
		}
	}

	@Test
	void anUnappliedScheduleChangesNothing() {
		schedule("highBay", TODAY.minusDays(3), 7, "days", false);
		assertEquals("Never", machine("HighBay01").getLastMaintenance());
		assertEquals("Unknown", machine("HighBay01").getMaintenanceDue());
		assertEquals(-1, stats.healthScore());
	}

	@Test
	void severalAppliedSchedulesOnOneMachineGiveTheLatestLastAndTheEarliestDue() {
		schedule("highBay", TODAY.minusDays(3), 7, "days", true); // 06-12 and 06-19
		schedule("highBay", TODAY.minusDays(10), 18, "days", true); // 06-05 and 06-23
		schedule("highBay", TODAY.minusDays(1), 1, "weeks", false); // not applied: ignored
		assertEquals(TODAY.minusDays(3).toString(), machine("HighBay01").getLastMaintenance());
		assertEquals(TODAY.plusDays(4).toString(), machine("HighBay01").getMaintenanceDue());
	}

	@Test
	void unconfirmedAppliedSchedulesCountToo() {
		long id = schedule("sortingLine", TODAY.minusDays(2), 10, "days", true);
		assertFalse(service.list().stream().filter(s -> s.id() == id).findFirst().orElseThrow().exactTimeSpecified());
		assertEquals(TODAY.minusDays(2).toString(), machine("SortingLine01").getLastMaintenance());
	}

	@Test
	void aFutureOnlyScheduleGivesNeverAndItsStartAsDue() {
		schedule("vacuumGripper1", TODAY.plusDays(5), 30, "days", true);
		assertEquals("Never", machine("VacuumGripper01").getLastMaintenance());
		assertEquals(TODAY.plusDays(5).toString(), machine("VacuumGripper01").getMaintenanceDue());
	}

	@Test
	void anOldScheduleIsNotLimitedByTheCalendarHorizon() {
		schedule("multiProcessing", LocalDate.of(2020, 1, 6), 1, "weeks", true); // Mondays; 2027-06-14 was one
		assertEquals("2027-06-14", machine("MultiProcessing01").getLastMaintenance());
		assertEquals("2027-06-21", machine("MultiProcessing01").getMaintenanceDue());
	}

	@Test
	void everyScheduleKeyReachesItsOwnMachine() {
		String[][] pairs = { { "sortingLine", "SortingLine01" }, { "vacuumGripper1", "VacuumGripper01" }, { "conveyorBelt", "ConveyorBelt01" },
				{ "vacuumGripper2", "VacuumGripper02" }, { "multiProcessing", "MultiProcessing01" }, { "highBay", "HighBay01" } };
		for (String[] p : pairs) {
			schedule(p[0], TODAY.minusDays(1), 10, "days", true);
			assertEquals(TODAY.minusDays(1).toString(), machine(p[1]).getLastMaintenance(), p[0]);
		}
		assertEquals(6, MaintenanceTransfer.MACHINE_IDS.size());
	}

	@Test
	void aDeletedScheduleLeavesTheMachineWithItsValuesAndRunsNoTransfer() {
		long id = schedule("highBay", TODAY.minusDays(3), 7, "days", true);
		String last = machine("HighBay01").getLastMaintenance();
		String due = machine("HighBay01").getMaintenanceDue();
		MACHINE_PUSHES.clear();
		service.delete(id);
		assertEquals(last, machine("HighBay01").getLastMaintenance());
		assertEquals(due, machine("HighBay01").getMaintenanceDue());
		assertTrue(MACHINE_PUSHES.isEmpty(), MACHINE_PUSHES.toString());
	}

	@Test
	void unapplyingKeepsTheMachinesValues() {
		long id = schedule("highBay", TODAY.minusDays(3), 7, "days", true);
		String last = machine("HighBay01").getLastMaintenance();
		service.update(id, new ScheduleUpdate("s", "highBay", TODAY.minusDays(3).atStartOfDay(), 30, "minutes", 7, "days", false, false));
		assertEquals(last, machine("HighBay01").getLastMaintenance());
		transfer.transfer(); // the periodic run also leaves it alone
		assertEquals(last, machine("HighBay01").getLastMaintenance());
	}

	@Test
	void aSaveRefreshesTheDatesAndAnUnchangedMachineIsNotPushedAgain() {
		long id = schedule("highBay", TODAY.minusDays(3), 7, "days", true);
		MACHINE_PUSHES.clear();
		transfer.transfer();
		assertTrue(MACHINE_PUSHES.isEmpty());
		service.update(id, new ScheduleUpdate("s", "highBay", TODAY.minusDays(1).atStartOfDay(), 30, "minutes", 7, "days", true, false));
		assertEquals(TODAY.minusDays(1).toString(), machine("HighBay01").getLastMaintenance());
		assertEquals(1, MACHINE_PUSHES.size());
	}

	@Test
	void theTransferIsScheduledEveryThirtyMinutes() {
		assertEquals(30, MaintenanceTransfer.APPLY_INTERVAL_MINUTES);
		List<Object[]> calls = new ArrayList<>();
		ScheduledExecutorService recording = (ScheduledExecutorService) Proxy.newProxyInstance(getClass().getClassLoader(),
				new Class<?>[] { ScheduledExecutorService.class }, (proxy, method, args) -> {
					if (method.getName().equals("scheduleAtFixedRate")) {
						calls.add(args);
					}
					return null;
				});
		transfer.schedule(recording);
		assertEquals(1, calls.size());
		assertEquals(30L, calls.get(0)[1]);
		assertEquals(30L, calls.get(0)[2]);
		assertEquals(TimeUnit.MINUTES, calls.get(0)[3]);
		((Runnable) calls.get(0)[0]).run(); // runs without error
	}

	@Test
	void datesAreComputedByAPureFunction() {
		Schedule a = new Schedule(1, "a", "highBay", 1, "hours", 1, "weeks", NOW.minusDays(3).toLocalDate().atStartOfDay(), false, true);
		assertNull(MaintenanceTransfer.dates(List.of(), NOW));
		assertEquals(new MaintenanceTransfer.Dates(TODAY.minusDays(3).toString(), TODAY.plusDays(4).toString()), MaintenanceTransfer.dates(List.of(a), NOW));
		Schedule future = new Schedule(2, "b", "highBay", 1, "hours", 1, "weeks", NOW.plusDays(9).toLocalDate().atStartOfDay(), false, true);
		assertEquals(new MaintenanceTransfer.Dates("Never", TODAY.plusDays(9).toString()), MaintenanceTransfer.dates(List.of(future), NOW));
	}
}
