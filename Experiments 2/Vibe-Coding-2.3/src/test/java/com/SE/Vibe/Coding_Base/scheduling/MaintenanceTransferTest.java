package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import com.SE.Vibe.Coding_Base.monitoring.HealthScoreService;
import com.SE.Vibe.Coding_Base.monitoring.MachineChangeListener;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt;
import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.scheduling.annotation.Scheduled;

/** The dates taken from applied schedules, with a fixed clock (SCH-8). */
class MaintenanceTransferTest {

	private static final LocalDateTime NOW = LocalDateTime.of(2027, 6, 15, 12, 0);

	private final ScheduleRepository repository = mock(ScheduleRepository.class);
	private final HealthScoreService health = mock(HealthScoreService.class);
	private final MachineChangeListener listener = mock(MachineChangeListener.class);
	private MaintenanceTransfer transfer;

	@BeforeEach
	void setUp() {
		when(health.applyMaintenanceDates(any(), any(), any())).thenReturn(Optional.empty());
		transfer = new MaintenanceTransfer(repository, health, List.of(listener),
				Clock.fixed(NOW.toInstant(ZoneOffset.UTC), ZoneOffset.UTC));
	}

	private static Schedule schedule(String machine, String start, int every, String unit, boolean confirmed, boolean applied) {
		return new Schedule(1, "x", machine, 1, "hours", every, unit, LocalDateTime.parse(start), confirmed, applied);
	}

	private static LocalDate date(String value) {
		return LocalDate.parse(value);
	}

	@Test
	void takesTheLatestPastAndEarliestFutureOfAllAppliedSchedulesOfAMachine() {
		when(repository.findAll()).thenReturn(List.of(
				schedule("conveyorBelt", "2027-06-01T00:00", 30, "days", false, true),
				schedule("conveyorBelt", "2027-06-10T00:00", 10, "days", true, true),
				schedule("conveyorBelt", "2027-06-14T00:00", 1, "days", true, false)));
		transfer.run();
		verify(health).applyMaintenanceDates("ConveyorBelt01", date("2027-06-10"), date("2027-06-20"));
		verify(health).recompute();
		verifyNoMoreInteractions(health);
	}

	@Test
	void aFutureScheduleHasNoLastMaintenanceAndAPastOneBeyondTheHorizonStillCounts() {
		when(repository.findAll()).thenReturn(List.of(
				schedule("highBay", "2027-07-01T00:00", 1, "weeks", false, true),
				schedule("sortingLine", "2020-01-01T00:00", 1, "years", false, true)));
		transfer.run();
		verify(health).applyMaintenanceDates("HighBay01", null, date("2027-07-01"));
		verify(health).applyMaintenanceDates("SortingLine01", date("2027-01-01"), date("2028-01-01"));
	}

	@Test
	void anOccurrenceExactlyNowIsTheLastOne() {
		when(repository.findAll()).thenReturn(List.of(schedule("vacuumGripper2", "2027-06-08T12:00", 1, "weeks", true, true)));
		transfer.run();
		verify(health).applyMaintenanceDates("VacuumGripper02", date("2027-06-15"), date("2027-06-22"));
	}

	@Test
	void machinesWithoutAnAppliedScheduleAreNotTouched() {
		when(repository.findAll()).thenReturn(List.of(schedule("conveyorBelt", "2027-06-01T00:00", 1, "days", true, false)));
		transfer.run();
		when(repository.findAll()).thenReturn(List.of()); // the schedule was deleted
		transfer.run();
		verify(health, never()).applyMaintenanceDates(any(), any(), any());
		verify(health, times(2)).recompute();
	}

	@Test
	void onlyChangedMachinesAreAnnounced() {
		MonitoringConveyorBelt belt = new MonitoringConveyorBelt();
		when(repository.findAll()).thenReturn(List.of(schedule("conveyorBelt", "2027-06-01T00:00", 1, "days", true, true)));
		when(health.applyMaintenanceDates(any(), any(), any())).thenReturn(Optional.of(belt)).thenReturn(Optional.empty());
		transfer.run();
		transfer.run();
		verify(listener, times(1)).onMachineChanged(belt, false);
	}

	@Test
	void previousFollowsClampedMonthEndsWithoutDrift() {
		Schedule monthly = schedule("highBay", "2027-01-31T00:00", 1, "months", true, true);
		assertEquals(LocalDateTime.of(2027, 5, 31, 0, 0), Occurrences.previous(monthly, NOW).orElseThrow());
		assertEquals(LocalDateTime.of(2027, 2, 28, 0, 0),
				Occurrences.previous(monthly, LocalDateTime.of(2027, 3, 30, 0, 0)).orElseThrow());
	}

	@Test
	void runsEveryThirtyMinutes() throws Exception {
		Scheduled timer = MaintenanceTransfer.class.getMethod("run").getAnnotation(Scheduled.class);
		assertEquals(30 * 60 * 1000L, timer.fixedRate());
	}
}
