package replay;

/** Computes absolute publish deadlines so that delays never accumulate. */
public final class Schedule {

	private Schedule() {
	}

	/** Nanoseconds after pass start at which the message is due. */
	public static long offsetNanos(ReplayMessage message, ReplayMessage first) {
		return Math.round((message.receiveTime() - first.receiveTime()) * 1_000_000_000d);
	}

	/** Absolute deadline on the System.nanoTime() clock. */
	public static long deadlineNanos(long passStartNanos, ReplayMessage message, ReplayMessage first) {
		return passStartNanos + offsetNanos(message, first);
	}
}
