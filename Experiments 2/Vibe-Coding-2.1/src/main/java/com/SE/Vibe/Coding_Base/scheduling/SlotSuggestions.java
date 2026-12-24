package com.SE.Vibe.Coding_Base.scheduling;

import java.math.BigInteger;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

/**
 * Steps 1 to 4 of SRS SCH-6. The throughput of a minute is 100 % inside the peak window and falls linearly
 * from both its edges to 0 % halfway between them: 100 × |2u − L| ÷ L, with L the minutes outside the window
 * and u the minutes since its end. All comparisons are made on the whole numbers |2u − L| (L inside the
 * window), so no tie and no limit is decided by rounding.
 */
public final class SlotSuggestions {

	private static final int DAY = 1_440;
	/** Slots start at every quarter hour (SUGGESTION_STEP). */
	private static final int STEP = 15;
	/** How many percentage points the alternative may be worse than the best (SUBOPTIMAL_DEPLETION_GAP). */
	private static final int GAP = 10;
	private static final int DEFAULT_DURATION = 60;

	private static final DateTimeFormatter TIME = DateTimeFormatter.ofPattern("HH:mm");

	private final int start;
	private final int end;
	private final int windowLength;
	/** What a minute's numerator is divided by to give its share of full throughput: L, or 1 if L is 0. */
	private final int scale;

	private SlotSuggestions(LocalTime windowStart, LocalTime windowEnd) {
		start = windowStart.toSecondOfDay() / 60;
		end = windowEnd.toSecondOfDay() / 60;
		int length = Math.floorMod(end - start, DAY);
		// A window that ends where it starts covers the whole day.
		windowLength = length == 0 ? DAY : length;
		scale = Math.max(1, DAY - windowLength);
	}

	/**
	 * The length of the slots in minutes: that of a duration given as a whole number from 1 in minutes or
	 * hours, at most a day, and 60 for any other duration.
	 */
	public static int durationMinutes(String duration, String unit) {
		DurationUnit known = DurationUnit.byKey(unit).orElse(null);
		if (known == null || duration == null || !duration.matches("\\d+")) {
			return DEFAULT_DURATION;
		}
		BigInteger minutes = new BigInteger(duration)
				.multiply(BigInteger.valueOf(known == DurationUnit.HOURS ? 60 : 1));
		return minutes.signum() == 0 ? DEFAULT_DURATION : minutes.min(BigInteger.valueOf(DAY)).intValue();
	}

	public static Suggestions suggest(int durationMinutes, LocalTime windowStart, LocalTime windowEnd) {
		SlotSuggestions day = new SlotSuggestions(windowStart, windowEnd);
		List<Candidate> candidates = IntStream.range(0, DAY / STEP)
				.mapToObj(index -> day.candidate(index * STEP, durationMinutes))
				.collect(Collectors.toList());
		Comparator<Candidate> closest = Comparator.<Candidate>comparingInt(slot -> slot.distance)
				.thenComparingInt(slot -> slot.start);
		Candidate best = candidates.stream()
				.min(Comparator.<Candidate>comparingLong(slot -> slot.sum).thenComparing(closest))
				.orElseThrow();
		// Mean throughput at most GAP points above the best: 100 S/(L d) <= 100 S_best/(L d) + GAP.
		long limit = 100 * best.sum + (long) GAP * day.scale * durationMinutes;
		Candidate alternative = candidates.stream()
				.filter(slot -> 100 * slot.sum <= limit)
				.min(closest)
				.orElseThrow();
		List<Suggestions.Slot> slots = new ArrayList<>();
		slots.add(day.slot(best, durationMinutes));
		if (alternative.start != best.start) {
			slots.add(day.slot(alternative, durationMinutes));
		}
		List<Double> profile = IntStream.range(0, DAY)
				.mapToObj(minute -> Math.round(10_000.0 * day.numerator(minute) / day.scale) / 100.0)
				.collect(Collectors.toList());
		return new Suggestions(durationMinutes, TIME.format(windowStart), TIME.format(windowEnd), profile, slots);
	}

	/** The throughput of a minute of the day, in units of 1/scale of full throughput. */
	private int numerator(int minute) {
		if (Math.floorMod(minute - start, DAY) < windowLength) {
			return scale;
		}
		return Math.abs(2 * Math.floorMod(minute - end, DAY) - (DAY - windowLength));
	}

	private Candidate candidate(int from, int duration) {
		long sum = 0;
		for (int offset = 0; offset < duration; offset++) {
			sum += numerator((from + offset) % DAY);
		}
		// From the slot's end forward to the window's start, or from the window's end forward to the slot.
		int distance = Math.min(Math.floorMod(start - (from + duration), DAY), Math.floorMod(from - end, DAY));
		return new Candidate(from, sum, distance);
	}

	private Suggestions.Slot slot(Candidate candidate, int duration) {
		long whole = (long) scale * duration;
		// Rounded half up, on whole numbers.
		int percent = Math.toIntExact((200 * candidate.sum + whole) / (2 * whole));
		return new Suggestions.Slot(time(candidate.start), time(candidate.start + duration), percent);
	}

	private static String time(int minute) {
		return TIME.format(LocalTime.ofSecondOfDay(minute % DAY * 60L));
	}

	private record Candidate(int start, long sum, int distance) {
	}
}
