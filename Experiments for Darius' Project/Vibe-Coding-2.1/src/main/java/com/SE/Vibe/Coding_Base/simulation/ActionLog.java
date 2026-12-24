package com.SE.Vibe.Coding_Base.simulation;

import java.time.Clock;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

/**
 * The action log of one slot (SRS SIM-7, PER-5). It keeps every line while there are at most
 * {@value #WINDOW}; beyond that, one line saying how many of the oldest were dropped, followed by the newest.
 * Lines are formatted only when read, so that fast verbose runs stay fast. Safe for use by several threads.
 */
public final class ActionLog {

	/** Most lines a log shows (MAX_LOG_LINES). */
	static final int WINDOW = 400;

	private static final DateTimeFormatter TIME = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss.SSS");

	private final Clock clock;
	private final boolean verbose;
	private final Deque<Line> lines = new ArrayDeque<>();
	private long count;

	ActionLog(Clock clock, boolean verbose) {
		this.clock = clock;
		this.verbose = verbose;
	}

	/** Whether workpieces started and states entered are to be logged too. */
	boolean verbose() {
		return verbose;
	}

	synchronized void add(String text) {
		lines.addLast(new Line(LocalDateTime.now(clock), text));
		count++;
		if (count > WINDOW) {
			// One place of the window goes to the line about the skipped ones.
			while (lines.size() > WINDOW - 1) {
				lines.removeFirst();
			}
		}
	}

	/** The number of lines ever added; it tells whether there is anything new. */
	synchronized long count() {
		return count;
	}

	/** The window as it is now, oldest first. */
	public synchronized List<String> lines() {
		List<String> window = new ArrayList<>(lines.size() + 1);
		if (count > lines.size()) {
			window.add((count - lines.size()) + " lines skipped");
		}
		lines.forEach(line -> window.add(TIME.format(line.time()) + " " + line.text()));
		return window;
	}

	private record Line(LocalDateTime time, String text) {
	}
}
