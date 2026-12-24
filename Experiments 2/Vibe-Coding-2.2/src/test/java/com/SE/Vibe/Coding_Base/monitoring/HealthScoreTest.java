package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

class HealthScoreTest {

	static final LocalDate TODAY = LocalDate.of(2026, 12, 6);

	private static MonitoringHighBay machine(String last, String due) {
		MonitoringHighBay m = new MonitoringHighBay();
		m.setLastMaintenance(last);
		m.setMaintenanceDue(due);
		return m;
	}

	private static MonitoringHighBay machine(int lastDaysFromToday, int dueDaysFromToday) {
		return machine(TODAY.plusDays(lastDaysFromToday).toString(), TODAY.plusDays(dueDaysFromToday).toString());
	}

	@Test
	void noMachinesOrNoDatesGiveUnknown() {
		assertEquals(-1, HealthScore.compute(List.of(), TODAY));
		assertEquals(-1, HealthScore.compute(List.of(machine("Never", "Unknown"), machine("Never", "Unknown")), TODAY));
	}

	@Test
	void halfwayIsFifty() {
		assertEquals(50, HealthScore.compute(List.of(machine(-10, 10)), TODAY));
	}

	@Test
	void justMaintainedIsOneHundred() {
		assertEquals(100, HealthScore.compute(List.of(machine(0, 10)), TODAY));
	}

	@Test
	void dueTodayOrOverdueIsZero() {
		assertEquals(0, HealthScore.compute(List.of(machine(-10, 0)), TODAY));
		assertEquals(0, HealthScore.compute(List.of(machine(-20, -10)), TODAY));
	}

	@Test
	void maintenanceInTheFutureIsClampedToOneHundred() {
		assertEquals(100, HealthScore.compute(List.of(machine(5, 15)), TODAY));
	}

	@Test
	void dueNotAfterLastExcludesTheMachine() {
		assertNull(HealthScore.machineScore(machine(-5, -5), TODAY));
		assertNull(HealthScore.machineScore(machine(-5, -10), TODAY));
		assertEquals(-1, HealthScore.compute(List.of(machine(-5, -5)), TODAY));
	}

	@Test
	void onlyDatesTakePart() {
		assertNull(HealthScore.machineScore(machine("Never", TODAY.plusDays(5).toString()), TODAY));
		assertNull(HealthScore.machineScore(machine(TODAY.minusDays(5).toString(), "Unknown"), TODAY));
		assertNull(HealthScore.machineScore(machine("2026-13-45", "2027-01-01"), TODAY));
		assertNull(HealthScore.machineScore(machine("yesterday", "tomorrow"), TODAY));
	}

	@Test
	void errorCapsTheScoreAtTwentyFive() {
		MonitoringHighBay high = machine(-1, 9); // 90
		assertEquals(90, HealthScore.machineScore(high, TODAY));
		high.setState(MachineState.ERROR);
		assertEquals(25, HealthScore.machineScore(high, TODAY));
		assertEquals(25, HealthScore.compute(List.of(high), TODAY));
	}

	@Test
	void errorDoesNotRaiseALowScore() {
		MonitoringHighBay low = machine(-9, 1); // 10
		low.setState(MachineState.ERROR);
		assertEquals(10, HealthScore.machineScore(low, TODAY));
	}

	@Test
	void otherStatesDoNotCap() {
		for (MachineState s : List.of(MachineState.RUNNING, MachineState.STOPPED, MachineState.INITIALIZED_IDLE)) {
			MonitoringHighBay m = machine(-1, 9);
			m.setState(s);
			assertEquals(90, HealthScore.machineScore(m, TODAY));
		}
	}

	@Test
	void meanIsRoundedHalfUp() {
		// scores 50 and 51 -> mean 50.5 -> 51
		assertEquals(50, HealthScore.machineScore(machine(-10, 10), TODAY));
		assertEquals(51, HealthScore.machineScore(machine(-49, 51), TODAY));
		assertEquals(51, HealthScore.compute(List.of(machine(-10, 10), machine(-49, 51)), TODAY));
		// scores 100 and 0 and 1 -> mean 33.67 -> 34
		assertEquals(34, HealthScore.compute(List.of(machine(0, 10), machine(-10, 0), machine(-99, 1)), TODAY));
	}

	@Test
	void machinesWithoutDatesDoNotDiluteTheMean() {
		assertEquals(50, HealthScore.compute(List.of(machine(0, 10), machine(-10, 0), machine("Never", "Unknown")), TODAY));
	}

	@Test
	void machineScoreRoundsHalfUp() {
		// d/D = 1/8 -> 87.5 -> 88
		assertEquals(88, HealthScore.machineScore(machine(-1, 7), TODAY));
		// d/D = 3/8 -> 62.5 -> 63
		assertEquals(63, HealthScore.machineScore(machine(-3, 5), TODAY));
	}
}
