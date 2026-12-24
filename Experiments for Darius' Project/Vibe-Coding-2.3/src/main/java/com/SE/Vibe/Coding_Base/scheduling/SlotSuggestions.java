package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.IntStream;

/**
 * Suggested maintenance slots (SCH-6, SRS steps 1 to 4). Everything is calculated on integers, so that ties are
 * real ties: per minute the throughput is {@code numerator / denominator} of 100 %, and slots are compared by the
 * sum of their numerators.
 */
public final class SlotSuggestions {

	private static final int DAY = 1440;
	/** SUGGESTION_STEP in minutes. */
	private static final int STEP = 15;
	/** SUBOPTIMAL_DEPLETION_GAP in percentage points. */
	private static final int GAP = 10;
	private static final int DEFAULT_DURATION = 60;

	/** A slot as time range, with its throughput depletion in whole percent. */
	public record Slot(String start, String end, long depletionPercent) {
	}

	/** The daily profile (percent per minute from 00:00) and the best slot, followed by the alternative if any. */
	public record Result(String windowStart, String windowEnd, int durationMinutes, List<Double> profile, List<Slot> slots) {
	}

	private record Candidate(int start, long sum, int distance) {
	}

	private SlotSuggestions() {
	}

	/** The slot length in minutes: at most a day, and 60 when the duration or its unit is invalid. */
	static int durationMinutes(String duration, String unit) {
		int factor = "minutes".equals(unit) ? 1 : "hours".equals(unit) ? 60 : 0;
		if (factor == 0 || duration == null || !duration.matches("\\d+") || duration.matches("0+")) {
			return DEFAULT_DURATION;
		}
		String digits = duration.replaceFirst("^0+", "");
		return digits.length() > 4 ? DAY : Math.min(DAY, Integer.parseInt(digits) * factor);
	}

	static Result suggest(int duration, LocalTime windowStart, LocalTime windowEnd) {
		int from = windowStart.getHour() * 60 + windowStart.getMinute();
		int to = windowEnd.getHour() * 60 + windowEnd.getMinute();
		int outside = from == to ? 0 : Math.floorMod(from - to, DAY);

		// with no time outside the window every minute is 100 %
		long denominator = Math.max(1, outside);
		long[] numerator = new long[DAY];
		for (int minute = 0; minute < DAY; minute++) {
			int sinceEnd = Math.floorMod(minute - to, DAY);
			numerator[minute] = sinceEnd < outside ? Math.abs(2L * sinceEnd - outside) : denominator;
		}

		List<Candidate> candidates = new ArrayList<>();
		for (int start = 0; start < DAY; start += STEP) {
			long sum = 0;
			for (int i = 0; i < duration; i++) {
				sum += numerator[(start + i) % DAY];
			}
			int distance = Math.min(Math.floorMod(from - (start + duration), DAY), Math.floorMod(start - to, DAY));
			candidates.add(new Candidate(start, sum, distance));
		}

		Comparator<Candidate> closest = Comparator.<Candidate>comparingInt(Candidate::distance).thenComparingInt(Candidate::start);
		Candidate best = candidates.stream().min(Comparator.<Candidate>comparingLong(Candidate::sum).thenComparing(closest))
				.orElseThrow();
		long whole = denominator * duration;
		// 100 * sum / whole is the depletion in percent, so "at most GAP points above the best" is:
		Candidate alternative = candidates.stream().filter(c -> 100 * c.sum() <= 100 * best.sum() + GAP * whole)
				.min(closest).orElseThrow();

		List<Slot> slots = new ArrayList<>();
		slots.add(slot(best, duration, whole));
		if (alternative.start() != best.start()) {
			slots.add(slot(alternative, duration, whole));
		}
		List<Double> profile = IntStream.range(0, DAY)
				.mapToObj(minute -> Math.round(10000.0 * numerator[minute] / denominator) / 100.0).toList();
		return new Result(windowStart.toString(), windowEnd.toString(), duration, profile, slots);
	}

	private static Slot slot(Candidate c, int duration, long whole) {
		LocalTime start = LocalTime.of(c.start() / 60, c.start() % 60);
		// the depletion 100 * sum / whole, rounded half up
		long percent = (200 * c.sum() + whole) / (2 * whole);
		return new Slot(start.toString(), start.plusMinutes(duration).toString(), percent);
	}
}
