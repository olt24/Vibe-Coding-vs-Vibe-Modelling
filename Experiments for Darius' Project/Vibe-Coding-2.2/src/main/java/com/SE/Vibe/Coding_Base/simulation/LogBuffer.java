package com.SE.Vibe.Coding_Base.simulation;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Supplier;

/**
 * The action log of one slot (MOD-7, PER-5): timestamped lines, of which only the newest 400 are kept. Thread-safe;
 * implements {@link ActionLog} so a slot processor can write to it.
 */
public final class LogBuffer implements ActionLog {

	public static final int WINDOW = 400;
	private static final DateTimeFormatter STAMP = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss.SSS");

	private final Supplier<LocalDateTime> clock;
	private final ArrayDeque<String> newest = new ArrayDeque<>(WINDOW + 1);
	private long total;
	private long version;

	public LogBuffer() {
		this(LocalDateTime::now);
	}

	LogBuffer(Supplier<LocalDateTime> clock) {
		this.clock = clock;
	}

	@Override
	public void add(String text) {
		String line = STAMP.format(clock.get()) + " " + text;
		synchronized (this) {
			newest.addLast(line);
			if (newest.size() > WINDOW) {
				newest.removeFirst();
			}
			total++;
			version++;
		}
	}

	/** All lines while there are at most 400, otherwise "N lines skipped" and the newest 399. */
	public synchronized List<String> window() {
		List<String> lines = new ArrayList<>(Math.min(newest.size(), WINDOW));
		if (total <= WINDOW) {
			lines.addAll(newest);
			return lines;
		}
		lines.add((total - (WINDOW - 1)) + " lines skipped");
		int skip = newest.size() - (WINDOW - 1);
		int i = 0;
		for (String line : newest) {
			if (i++ >= skip) {
				lines.add(line);
			}
		}
		return lines;
	}

	/** Grows with every added line; equal values mean an unchanged window. */
	public synchronized long version() {
		return version;
	}
}
