package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.stream.Collectors;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Primary;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.config.FixedRateTask;
import org.springframework.scheduling.config.ScheduledTask;
import org.springframework.scheduling.config.ScheduledTaskHolder;
import org.springframework.scheduling.support.ScheduledMethodRunnable;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MaintenanceService;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.fasterxml.jackson.databind.JsonNode;

@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:transfer;DB_CLOSE_DELAY=-1")
class MaintenanceTransferTests {

	private static final Instant NOON = Instant.parse("2026-03-15T12:00:00Z");
	private static final String EXECUTING = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting";

	/** A clock the tests set. */
	static class SettableClock extends Clock {

		volatile Instant now = NOON;

		@Override
		public Instant instant() {
			return now;
		}

		@Override
		public ZoneId getZone() {
			return ZoneOffset.UTC;
		}

		@Override
		public Clock withZone(ZoneId zone) {
			throw new UnsupportedOperationException();
		}
	}

	@TestConfiguration
	static class SetTime {

		@Bean
		@Primary
		SettableClock settableClock() {
			return new SettableClock();
		}
	}

	@Autowired
	private SettableClock clock;

	@Autowired
	private ScheduleService schedules;

	@Autowired
	private MaintenanceTransfer transfer;

	@Autowired
	private MaintenanceService maintenance;

	@Autowired
	private MachineRegistry registry;

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private ScheduledTaskHolder tasks;

	@Autowired
	private TestRestTemplate rest;

	@Autowired
	private JdbcTemplate jdbc;

	@BeforeEach
	void reset() {
		clock.now = NOON;
		jdbc.update("DELETE FROM schedule");
		send("{\"value\": false}");
		maintenance.setMaintenanceDates(registry.machines().stream().collect(Collectors
				.toMap(MonitoringMachine::getMachineId, machine -> new MaintenanceService.Dates(null, null))));
	}

	private void send(String payload) {
		processor.handle(EXECUTING, payload.getBytes(StandardCharsets.UTF_8));
	}

	private static Schedule schedule(ScheduleMachine machine, String start, int every, boolean applied) {
		return new Schedule(null, "x", machine, 30, DurationUnit.MINUTES, every, RepeatUnit.DAYS,
				LocalDateTime.parse(start), false, applied);
	}

	private Schedule applied(ScheduleMachine machine, String start, int every) {
		return schedules.create(schedule(machine, start, every, true));
	}

	private String dates(String machineId) {
		return registry.machines().stream()
				.filter(machine -> machine.getMachineId().equals(machineId))
				.map(machine -> machine.getLastMaintenance() + " " + machine.getMaintenanceDue())
				.findFirst()
				.orElseThrow();
	}

	private static ScheduleUpdate save(Schedule schedule, boolean apply) {
		return new ScheduleUpdate(new Schedule(null, schedule.description(), schedule.machine(), schedule.duration(),
				schedule.durationUnit(), schedule.repeatEvery(), schedule.repeatUnit(), schedule.startTime(), false,
				apply), false);
	}

	/** SRS Table 1.2. */
	@Test
	void namesEveryMachineOfTheLineByItsScheduleKey() {
		List<String> ids = Arrays.stream(ScheduleMachine.values()).map(ScheduleMachine::machineId)
				.collect(Collectors.toList());

		assertEquals(List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02",
				"MultiProcessing01", "HighBay01"), ids);
		assertEquals(ids, registry.machines().stream().map(MonitoringMachine::getMachineId).collect(Collectors.toList()));
	}

	@Test
	void takesTheLatestPastAndTheEarliestComingDateOfSeveralSchedules() {
		applied(ScheduleMachine.HIGH_BAY, "2026-03-01T00:00", 30);
		applied(ScheduleMachine.HIGH_BAY, "2026-03-10T00:00", 100);
		applied(ScheduleMachine.HIGH_BAY, "2026-03-20T00:00", 1);

		assertEquals("2026-03-10 2026-03-20", dates("HighBay01"));
	}

	@Test
	void namesNoLastMaintenanceForAScheduleStillToStart() {
		applied(ScheduleMachine.VACUUM_GRIPPER_2, "2026-04-01T00:00", 7);

		assertEquals("Never 2026-04-01", dates("VacuumGripper02"));
		assertEquals("Never Unknown", dates("VacuumGripper01"));
	}

	@Test
	void countsAnOccurrenceAtThisTimeAsDoneAndGoesBeyondTheHorizon() {
		applied(ScheduleMachine.SORTING_LINE, "2020-03-15T12:00", 1);

		assertEquals("2026-03-15 2026-03-16", dates("SortingLine01"));
	}

	@Test
	void leavesMachinesWithoutAnAppliedScheduleAlone() {
		maintenance.setMaintenanceDates("MultiProcessing01", clock.instant().atZone(ZoneOffset.UTC).toLocalDate(), null);
		Schedule unapplied = schedules.create(schedule(ScheduleMachine.MULTI_PROCESSING, "2026-03-01T00:00", 7, false));
		schedules.update(unapplied.id(), save(unapplied, false));

		assertEquals("2026-03-15 Unknown", dates("MultiProcessing01"));

		schedules.update(unapplied.id(), save(unapplied, true));
		assertEquals("2026-03-15 2026-03-22", dates("MultiProcessing01"));

		clock.now = NOON.plusSeconds(30 * 86400);
		schedules.update(unapplied.id(), save(unapplied, false));
		assertEquals("2026-03-15 2026-03-22", dates("MultiProcessing01"));
	}

	@Test
	void doesNotTransferOnDeletionAndKeepsTheDates() {
		applied(ScheduleMachine.HIGH_BAY, "2026-03-20T00:00", 7);
		Schedule other = applied(ScheduleMachine.CONVEYOR_BELT, "2026-03-05T00:00", 30);
		clock.now = NOON.plusSeconds(30 * 86400);

		schedules.delete(other.id());

		assertEquals("Never 2026-03-20", dates("HighBay01"));
		transfer.transfer();
		assertEquals("2026-04-10 2026-04-17", dates("HighBay01"));
		assertEquals("2026-03-05 2026-04-04", dates("ConveyorBelt01"));
	}

	@Test
	void savesNoMachineWhoseDatesStayButCountsTheNewDay() {
		applied(ScheduleMachine.CONVEYOR_BELT, "2026-03-05T00:00", 30);
		List<String> saved = new CopyOnWriteArrayList<>();
		registry.addChangeListener(machine -> saved.add(machine.getMachineId()));
		clock.now = NOON.plusSeconds(3 * 86400);

		transfer.transfer();

		assertEquals(List.of(), saved);
		assertEquals(57, healthScore());
	}

	@Test
	void runsEveryThirtyMinutes() {
		List<FixedRateTask> found = tasks.getScheduledTasks().stream()
				.map(ScheduledTask::getTask)
				.filter(task -> task.getRunnable() instanceof ScheduledMethodRunnable runnable
						&& runnable.getTarget() instanceof MaintenanceTransfer)
				.map(FixedRateTask.class::cast)
				.collect(Collectors.toList());

		assertEquals(1, found.size());
		assertEquals(30 * 60 * 1000, found.get(0).getInterval());
		assertEquals(30 * 60 * 1000, found.get(0).getInitialDelay());
	}

	/** AC-15, through the API. */
	@Test
	void showsTheDatesOfAnAppliedScheduleAndTheirScore() {
		JsonNode created = rest.postForObject("/api/schedules", json("{\"description\": \"belt\", "
				+ "\"machine\": \"conveyorBelt\", \"startDate\": \"2026-03-05\", \"duration\": 30, "
				+ "\"durationUnit\": \"minutes\", \"repeatEvery\": 30, \"repeatUnit\": \"days\"}"), JsonNode.class);
		assertEquals("Never Unknown", dates("ConveyorBelt01"));

		HttpStatus status = rest.exchange("/api/schedules/" + created.get("id").asLong(), HttpMethod.PUT,
				json("{\"description\": \"belt\", \"machine\": \"conveyorBelt\", "
						+ "\"startTime\": \"2026-03-05T00:00\", \"duration\": 30, \"durationUnit\": \"minutes\", "
						+ "\"repeatEvery\": 30, \"repeatUnit\": \"days\", \"applyToMonitoring\": true, "
						+ "\"timePicked\": false}"),
				JsonNode.class).getStatusCode();

		assertEquals(HttpStatus.OK, status);
		assertEquals("2026-03-05 2026-04-04", dates("ConveyorBelt01"));
		assertEquals(67, healthScore());
		send("not json");
		assertEquals(25, healthScore());
	}

	private int healthScore() {
		return rest.getForObject("/api/stats", JsonNode.class).get("healthScore").asInt();
	}

	private static HttpEntity<String> json(String body) {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		return new HttpEntity<>(body, headers);
	}
}
