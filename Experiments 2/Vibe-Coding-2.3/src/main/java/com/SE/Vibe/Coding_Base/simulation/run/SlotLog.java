package com.SE.Vibe.Coding_Base.simulation.run;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;

/**
 * The action log of one slot (SIM-7). Only a window is kept: all lines while there are at most
 * {@value #MAX_LINES}, otherwise one "N lines skipped" line followed by the newest 399 lines (I-14).
 * Memory is bounded by the window, however many lines are logged. Thread-safe.
 */
public final class SlotLog {

	public static final int MAX_LINES = 400;

	private static final DateTimeFormatter TIMESTAMP = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss.SSS");

	private final ArrayDeque<String> tail = new ArrayDeque<>(MAX_LINES + 1);
	private long total;

	/** Adds a line: the timestamp in backend local time, a space and the text. */
	public synchronized void add(String text) {
		add(LocalDateTime.now(), text);
	}

	synchronized void add(LocalDateTime time, String text) {
		tail.addLast(TIMESTAMP.format(time) + " " + text);
		if (tail.size() > MAX_LINES) {
			tail.removeFirst();
		}
		total++;
	}

	/** Number of lines logged in total, including those no longer kept. */
	public synchronized long total() {
		return total;
	}

	/** The window: at most 400 lines, the first one "N lines skipped" if lines were dropped. */
	public synchronized List<String> window() {
		List<String> lines = new ArrayList<>(MAX_LINES);
		if (total <= MAX_LINES) {
			lines.addAll(tail);
			return lines;
		}
		lines.add((total - (MAX_LINES - 1)) + " lines skipped");
		int skip = tail.size() - (MAX_LINES - 1);
		int i = 0;
		for (String line : tail) {
			if (i++ >= skip) {
				lines.add(line);
			}
		}
		return lines;
	}
}
