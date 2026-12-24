package com.SE.Vibe.Coding_Base.persistence;

import java.time.Duration;
import java.util.EnumMap;
import java.util.Map;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledThreadPoolExecutor;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.twin.LiveTwin;
import com.SE.Vibe.Coding_Base.twin.Machine;
import org.slf4j.Logger;

/**
 * Decides when a changed twin is stored, on a thread of its own. For each
 * machine two writes are at least one interval apart. A change is written at
 * once if the last write is that old, otherwise when the interval ends, with
 * the values the twin has then.
 */
class SnapshotWriter {

	/**
	 * Reads a twin as it is now, running the given task at the same moment, so
	 * that no change comes between the two.
	 */
	@FunctionalInterface
	interface TwinSource {
		LiveTwin read(Machine machine, Runnable atTheSameMoment);
	}

	/** Where a snapshot goes. */
	@FunctionalInterface
	interface Sink {
		void write(LiveTwin twin) throws Exception;
	}

	private static final class Slot {
		/** A write is scheduled and has not yet read the twin. */
		private boolean due;
		private boolean written;
		private long lastWriteNanos;
	}

	private final TwinSource twins;
	private final Sink sink;
	private final long intervalNanos;
	private final Logger log;
	private final Map<Machine, Slot> slots = new EnumMap<>(Machine.class);
	private final ScheduledThreadPoolExecutor executor;
	/** The last write failed; only the writer thread uses it. */
	private boolean failing;

	SnapshotWriter(TwinSource twins, Sink sink, Duration interval, Logger log) {
		this.twins = twins;
		this.sink = sink;
		this.intervalNanos = interval.toNanos();
		this.log = log;
		for (Machine machine : Machine.values()) {
			slots.put(machine, new Slot());
		}
		executor = new ScheduledThreadPoolExecutor(1, task -> {
			Thread thread = new Thread(task, "ftdt-snapshot-writer");
			thread.setDaemon(true);
			return thread;
		});
		// So that stopping still writes what waits for the end of its interval.
		executor.setExecuteExistingDelayedTasksAfterShutdownPolicy(true);
	}

	/** Notes a change. It only schedules work, so it never waits for the database. */
	synchronized void changed(Machine machine) {
		Slot slot = slots.get(machine);
		if (slot.due) {
			return;
		}
		long delay = slot.written ? Math.max(0, slot.lastWriteNanos + intervalNanos - System.nanoTime()) : 0;
		try {
			executor.schedule(() -> write(machine), delay, TimeUnit.NANOSECONDS);
			slot.due = true;
		} catch (RejectedExecutionException stopped) {
			log.error("A change of {} cannot be stored: the snapshot writer has stopped", machine.machineName());
		}
	}

	/** From here on a change needs a further write, as this one no longer sees it. */
	private synchronized void writeBegins(Machine machine) {
		Slot slot = slots.get(machine);
		slot.due = false;
		slot.written = true;
		slot.lastWriteNanos = System.nanoTime();
	}

	private void write(Machine machine) {
		try {
			// Marking and reading are one step. A change between the two would be in this
			// snapshot and still cause another one with the same values.
			sink.write(twins.read(machine, () -> writeBegins(machine)));
			if (failing) {
				failing = false;
				log.info("Snapshots are being stored again");
			}
		} catch (Throwable failure) {
			// Once for a series of failures, not at every retry.
			if (!failing) {
				failing = true;
				log.error("A snapshot of {} could not be stored; retrying", machine.machineName(), failure);
			}
			changed(machine);
		}
	}

	/**
	 * Writes what is pending, each when its interval allows, and ends the thread.
	 *
	 * @return false if the writes did not finish within the limit
	 */
	boolean stop(Duration limit) {
		executor.shutdown();
		try {
			if (executor.awaitTermination(limit.toNanos(), TimeUnit.NANOSECONDS)) {
				return true;
			}
			log.error("Storing the last snapshots did not finish within {} s", limit.toSeconds());
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
		}
		executor.shutdownNow();
		return false;
	}
}
