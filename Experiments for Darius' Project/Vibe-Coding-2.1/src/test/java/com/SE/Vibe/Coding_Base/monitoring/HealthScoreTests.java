package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDate;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class HealthScoreTests {

	private static final LocalDate TODAY = LocalDate.of(2026, 3, 15);

	/** A machine maintained {@code elapsed} days ago and due {@code interval} days after that. */
	private static MonitoringMachine maintained(int elapsed, int interval) {
		MonitoringMachine machine = MachineType.HIGH_BAY.newMachine();
		LocalDate last = TODAY.minusDays(elapsed);
		machine.setLastMaintenance(last.toString());
		machine.setMaintenanceDue(last.plusDays(interval).toString());
		return machine;
	}

	@Test
	void scoresTheRemainingShareOfTheInterval() {
		assertEquals(67, HealthScore.of(List.of(maintained(10, 30)), TODAY));
	}

	@Test
	void capsAMachineInError() {
		MonitoringMachine machine = maintained(10, 30);
		machine.setState(MachineState.ERROR);

		assertEquals(25, HealthScore.of(List.of(machine), TODAY));
	}

	@Test
	void keepsALowerScoreOfAMachineInError() {
		MonitoringMachine machine = maintained(27, 30);
		machine.setState(MachineState.ERROR);

		assertEquals(10, HealthScore.of(List.of(machine), TODAY));
	}

	@Test
	void isUnknownWithoutDates() {
		assertEquals(-1, HealthScore.of(List.of(MachineType.HIGH_BAY.newMachine()), TODAY));
		assertEquals(-1, HealthScore.of(List.of(), TODAY));
	}

	@ParameterizedTest
	@CsvSource({ "0, 30, 100", "30, 30, 0", "45, 30, 0", "-5, 30, 100", "15, 30, 50", "1, 200, 100", "199, 200, 1",
			"1, 8, 88", "3, 8, 63" })
	void roundsHalvesUpAndStaysFrom0To100(int elapsed, int interval, int score) {
		assertEquals(score, HealthScore.ofMachine(maintained(elapsed, interval), TODAY).orElseThrow());
	}

	@ParameterizedTest
	@CsvSource({ "Never, Unknown", "Never, 2026-04-01", "2026-03-01, Unknown", "2026-03-01, 2026-03-01",
			"2026-03-02, 2026-03-01", "01.03.2026, 2026-04-01", "2026-02-30, 2026-04-01" })
	void leavesOutMachinesWithoutAValidInterval(String last, String due) {
		MonitoringMachine machine = MachineType.HIGH_BAY.newMachine();
		machine.setLastMaintenance(last);
		machine.setMaintenanceDue(due);

		assertTrue(HealthScore.ofMachine(machine, TODAY).isEmpty());
	}

	@Test
	void takesTheRoundedMeanOfTheParticipatingMachines() {
		assertEquals(84, HealthScore.of(
				List.of(maintained(10, 30), maintained(0, 30), MachineType.SORTING_LINE.newMachine()), TODAY));
	}
}
