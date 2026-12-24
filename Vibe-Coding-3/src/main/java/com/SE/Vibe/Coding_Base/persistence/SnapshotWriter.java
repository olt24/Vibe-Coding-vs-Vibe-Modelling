package com.SE.Vibe.Coding_Base.persistence;

import java.time.Duration;
import java.util.EnumMap;
import java.util.Map;
import java.util.concurrent.ScheduledThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import java.util.function.Function;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.Twin;

import org.slf4j.Logger;

/**
 * Decides when a changed twin is saved (SRS ING-8, PLAN.md I-5), and saves it on its own thread.
 *
 * <p>Two writes of one machine start at least {@code interval} apart. A change is written at once if
 * the last write is at least that old, otherwise exactly when the interval ends, with the values the
 * twin has then. So the last change of a burst is always written, at most one interval after it.
 */
final class SnapshotWriter implements AutoCloseable {

	/** Stores a twin; may be slow and may fail. */
	@FunctionalInterface
	interface Save {

		void save(Twin twin) throws Exception;
	}

	private static final Duration CLOSE_LIMIT = Duration.ofSeconds(5);

	/** What is known about one machine; guarded by the writer's monitor. */
	private static final class Schedule {

		/** A write is scheduled and has not started yet. */
		private boolean waiting;
		private boolean writtenBefore;
		private long lastStartNanos;
		private boolean failing;
	}

	private final Function<Machine, Twin> currentTwin;
	private final Save save;
	private final long intervalNanos;
	private final Logger log;
	private final Map<Machine, Schedule> schedules = new EnumMap<>(Machine.class);
	private final ScheduledThreadPoolExecutor executor;
	private boolean closed;

	SnapshotWriter(Function<Machine, Twin> currentTwin, Save save, Duration interval, Logger log) {
		this.currentTwin = currentTwin;
		this.save = save;
		this.intervalNanos = interval.toNanos();
		this.log = log;
		for (Machine machine : Machine.values()) {
			schedules.put(machine, new Schedule());
		}
		// After shutdown(), tasks already scheduled still run at their due time.
		executor = new ScheduledThreadPoolExecutor(1, task -> new Thread(task, "snapshot-writer"));
		executor.setExecuteExistingDelayedTasksAfterShutdownPolicy(true);
	}

	/** Notes that a twin's state or an attribute changed. Returns at once; safe on any thread. */
	synchronized void changed(Machine machine) {
		if (!closed) {
			schedule(machine);
		}
	}

	private synchronized void schedule(Machine machine) {
		Schedule schedule = schedules.get(machine);
		if (schedule.waiting) {
			// That write has not read the twin yet, so it will include this change.
			return;
		}
		schedule.waiting = true;
		long delay = schedule.writtenBefore
				? Math.max(0, schedule.lastStartNanos + intervalNanos - System.nanoTime())
				: 0;
		executor.schedule(() -> write(machine), delay, TimeUnit.NANOSECONDS);
	}

	private void write(Machine machine) {
		Schedule schedule = schedules.get(machine);
		synchronized (this) {
			// Cleared before the twin is read: a change from now on schedules another write.
			schedule.waiting = false;
			schedule.writtenBefore = true;
			schedule.lastStartNanos = System.nanoTime();
		}
		try {
			save.save(currentTwin.apply(machine));
			succeeded(machine, schedule);
		}
		catch (Throwable ex) {
			failed(machine, schedule, ex);
		}
	}

	private synchronized void succeeded(Machine machine, Schedule schedule) {
		if (schedule.failing) {
			schedule.failing = false;
			log.info("Snapshots of {} are being stored again", machine.machineName());
		}
	}

	private synchronized void failed(Machine machine, Schedule schedule, Throwable problem) {
		if (closed && !schedule.waiting) {
			log.error("The last snapshot of {} could not be stored before closing", machine.machineName(), problem);
			return;
		}
		if (!schedule.failing) {
			schedule.failing = true;
			log.error("Could not store a snapshot of {}; will keep trying", machine.machineName(), problem);
		}
		else {
			log.debug("Still cannot store a snapshot of {}", machine.machineName(), problem);
		}
		if (!closed) {
			schedule(machine);
		}
	}

	/** Takes no further changes, writes those that are waiting when they are due, and stops. */
	@Override
	public void close() {
		synchronized (this) {
			if (closed) {
				return;
			}
			closed = true;
			executor.shutdown();
		}
		try {
			if (!executor.awaitTermination(CLOSE_LIMIT.toMillis(), TimeUnit.MILLISECONDS)) {
				executor.shutdownNow();
				log.error("Gave up waiting for the last snapshots to be stored");
			}
		}
		catch (InterruptedException ex) {
			executor.shutdownNow();
			Thread.currentThread().interrupt();
		}
	}
}
