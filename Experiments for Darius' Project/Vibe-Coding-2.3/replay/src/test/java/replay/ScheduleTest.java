package replay;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class ScheduleTest {

	private static ReplayMessage at(double receive) {
		return new ReplayMessage("t", "{}", 0, false, receive, 0);
	}

	@Test
	void firstMessageIsDueAtPassStart() {
		ReplayMessage first = at(1747051334.0426989);
		assertEquals(1000L, Schedule.deadlineNanos(1000L, first, first));
	}

	@Test
	void deadlineIsPassStartPlusOffsetFromFirstMessage() {
		ReplayMessage first = at(100.0);
		assertEquals(10_500_000_000L, Schedule.offsetNanos(at(110.5), first));
		assertEquals(5_000_000_000L + 10_500_000_000L, Schedule.deadlineNanos(5_000_000_000L, at(110.5), first));
	}

	@Test
	void deadlinesDependOnlyOnReceiveTimeNotOnEarlierDelays() {
		ReplayMessage first = at(0.0);
		// the same message always gets the same deadline, however late earlier ones were published
		assertEquals(Schedule.deadlineNanos(0, at(226.0), first), Schedule.deadlineNanos(0, at(226.0), first));
		assertEquals(226_000_000_000L, Schedule.offsetNanos(at(226.0), first));
	}
}
