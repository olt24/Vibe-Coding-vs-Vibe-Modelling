package com.SE.Vibe.replay;

import java.math.BigDecimal;
import java.math.RoundingMode;

/** Deadline arithmetic. Every deadline is counted from the start of the pass, so delays do not add up. */
final class Schedule {

	private Schedule() {
	}

	/** Converts exact decimal seconds to nanoseconds. */
	static long nanos(BigDecimal seconds) {
		return seconds.movePointRight(9).setScale(0, RoundingMode.HALF_UP).longValueExact();
	}

	/** The time at which a message is due. */
	static long deadline(long passStartNanos, RecordedMessage message) {
		return passStartNanos + message.offsetNanos();
	}

	/** The pass start for which the given message is due now; used to continue after an interruption. */
	static long passStartFor(long nowNanos, RecordedMessage message) {
		return nowNanos - message.offsetNanos();
	}
}
