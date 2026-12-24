package com.SE.Vibe.Coding_Base.scheduling;

import java.util.List;

/**
 * Suggested times of day for a maintenance (SRS SCH-6).
 *
 * @param durationMinutes the length of the suggested slots
 * @param profile         the throughput of every minute of the day in percent
 * @param slots           the best slot and, if it differs, the alternative
 */
public record Suggestions(int durationMinutes, String windowStart, String windowEnd, List<Double> profile,
		List<Slot> slots) {

	/**
	 * A suggested slot; it may run past midnight.
	 *
	 * @param depletion mean throughput during the slot, in whole percent
	 */
	public record Slot(String start, String end, int depletion) {
	}
}
