package replay;

import java.math.BigDecimal;
import java.math.RoundingMode;

/** Pure timing arithmetic of the replay. */
public final class Schedule {

	private Schedule() {
	}

	/** Absolute deadline: pass start + (receive time - first receive time). */
	public static long deadlineNanos(long passStartNanos, BigDecimal receiveTime, BigDecimal firstReceiveTime) {
		return passStartNanos + toNanos(receiveTime.subtract(firstReceiveTime));
	}

	/** Pause between two passes: the sixth field of the first record. */
	public static long passGapNanos(BigDecimal secondsSincePrevious) {
		return toNanos(secondsSincePrevious);
	}

	private static long toNanos(BigDecimal seconds) {
		return seconds.movePointRight(9).setScale(0, RoundingMode.HALF_UP).longValueExact();
	}
}
