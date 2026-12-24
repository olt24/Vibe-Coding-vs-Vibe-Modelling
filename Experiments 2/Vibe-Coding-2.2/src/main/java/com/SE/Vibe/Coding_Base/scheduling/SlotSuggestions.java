package com.SE.Vibe.Coding_Base.scheduling;

import java.util.Comparator;
import java.util.List;
import java.util.function.Function;
import java.util.regex.Pattern;

/**
 * Suggested maintenance slots (SCH-6, steps 1 to 4 after the SCH table). Everything is minutes of the day. All
 * comparisons use integers: a slot's depletion is {@code 100 x numerator / (L x duration)}, and all slots share L and
 * the duration, so the numerator orders them exactly.
 */
public final class SlotSuggestions {

	public static final int DAY = 1440;
	/** SUGGESTION_STEP. */
	public static final int STEP = 15;
	/**
	 * SUBOPTIMAL_DEPLETION_GAP in percentage points. A slot is within the gap if its depletion, 100 x N / (L x D), is at
	 * most the best's plus the gap, i.e. {@code 100 x N <= 100 x bestN + gap x L x D}.
	 */
	public static final int GAP_POINTS = 10;
	public static final int INVALID_DURATION = 60;

	private static final Pattern WHOLE = Pattern.compile("\\d+");
	private static final Pattern TIME = Pattern.compile("([01]\\d|2[0-3]):([0-5]\\d)");

	private SlotSuggestions() {
	}

	/** A candidate slot; {@code start} and {@code end} are minutes of the day, the end wrapping past midnight. */
	public record Slot(int start, int end, double depletionPercent, int distance) {
	}

	public record Result(int durationMinutes, int windowStart, int windowEnd, double[] profile, Slot best, Slot alternative) {
	}

	/** The schedule's duration in minutes for the slots: at most 1,440, and 60 if the duration is invalid. */
	public static int minutes(String duration, String unit) {
		if (duration == null || !WHOLE.matcher(duration).matches() || (unit != null && !unit.equals("minutes") && !unit.equals("hours"))) {
			return INVALID_DURATION;
		}
		String digits = duration.replaceFirst("^0+(?=\\d)", "");
		if (digits.equals("0")) {
			return INVALID_DURATION;
		}
		if (digits.length() > 6) {
			return DAY;
		}
		long value = Long.parseLong(digits) * ("hours".equals(unit) ? 60 : 1);
		return (int) Math.min(DAY, value);
	}

	/** Minutes of the day of an {@code HH:mm} text, or -1 if it is not one. */
	public static int parseTime(String text) {
		var m = text == null ? null : TIME.matcher(text);
		return m != null && m.matches() ? Integer.parseInt(m.group(1)) * 60 + Integer.parseInt(m.group(2)) : -1;
	}

	public static String format(int minute) {
		return String.format("%02d:%02d", minute / 60 % 24, minute % 60);
	}

	private static int mod(int value) {
		return ((value % DAY) + DAY) % DAY;
	}

	public static Result compute(int duration, int windowStart, int windowEnd) {
		int length = mod(windowEnd - windowStart) == 0 ? DAY : mod(windowEnd - windowStart);
		int outside = DAY - length; // L
		long[] weight = new long[DAY]; // numerator share of every minute
		double[] profile = new double[DAY];
		for (int m = 0; m < DAY; m++) {
			boolean inside = mod(m - windowStart) < length;
			if (outside == 0 || inside) {
				weight[m] = outside;
				profile[m] = 100;
			} else {
				long u = mod(m - windowEnd);
				weight[m] = Math.abs(2 * u - outside);
				profile[m] = Math.round(100.0 * weight[m] / outside * 100) / 100.0;
			}
		}

		record Candidate(int start, long numerator, int distance) {
		}
		Candidate[] all = new Candidate[DAY / STEP];
		for (int i = 0; i < all.length; i++) {
			int start = i * STEP;
			long numerator = 0;
			for (int k = 0; k < duration; k++) {
				numerator += weight[(start + k) % DAY];
			}
			int end = (start + duration) % DAY;
			all[i] = new Candidate(start, numerator, Math.min(mod(windowStart - end), mod(start - windowEnd)));
		}
		Comparator<Candidate> byDistance = Comparator.comparingInt(Candidate::distance).thenComparingInt(Candidate::start);
		Candidate best = List.of(all).stream().min(Comparator.comparingLong(Candidate::numerator).thenComparing(byDistance)).orElseThrow();
		Candidate alternative = List.of(all).stream()
				.filter(c -> 100L * c.numerator() <= 100L * best.numerator() + (long) GAP_POINTS * outside * duration)
				.min(byDistance).orElseThrow();
		Function<Candidate, Slot> slot = c -> new Slot(c.start(), (c.start() + duration) % DAY,
				outside == 0 ? 100.0 : Math.round(100.0 * 100.0 * c.numerator() / ((double) outside * duration)) / 100.0, c.distance());
		return new Result(duration, windowStart, windowEnd, profile, slot.apply(best),
				alternative.start() == best.start() ? null : slot.apply(alternative));
	}
}
