package replay;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.math.BigDecimal;
import org.junit.jupiter.api.Test;

class ScheduleTest {

	static final BigDecimal T0 = new BigDecimal("1747051334.0426989");

	@Test
	void firstMessageIsDueAtPassStart() {
		assertEquals(1_000L, Schedule.deadlineNanos(1_000L, T0, T0));
	}

	@Test
	void deadlineIsPassStartPlusOffsetFromFirstReceiveTime() {
		BigDecimal t = new BigDecimal("1747051334.5426989"); // 0.5 s later
		assertEquals(10L + 500_000_000L, Schedule.deadlineNanos(10L, t, T0));
	}

	@Test
	void wholePassSpanIsPreserved() {
		BigDecimal last = T0.add(new BigDecimal("226.28812527656555"));
		assertEquals(226_288_125_277L, Schedule.deadlineNanos(0L, last, T0));
	}

	@Test
	void passGapIsTheSixthFieldOfTheFirstRecord() {
		assertEquals(40_951_252L, Schedule.passGapNanos(new BigDecimal("0.04095125198364258")));
	}
}
