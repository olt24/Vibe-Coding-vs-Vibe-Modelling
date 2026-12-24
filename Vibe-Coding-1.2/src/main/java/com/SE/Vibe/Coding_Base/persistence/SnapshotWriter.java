package com.SE.Vibe.Coding_Base.persistence;

import java.sql.SQLException;
import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;
import java.util.concurrent.atomic.AtomicBoolean;

import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.DisposableBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * Restores the live twins from their latest snapshots, then stores a snapshot after each change: at
 * once if the machine's last write is at least one second old, otherwise when that second ends, with the
 * values current then. So a machine is written at most once a second and the last change of a burst is
 * never lost.
 *
 * <p>Creating this object restores the twins. Spring creates all beans before it starts the MQTT
 * subscription, so no message arrives earlier.
 */
@Component
public class SnapshotWriter implements DisposableBean, AutoCloseable {

	/** The least time between two writes for one machine. */
	static final Duration MIN_INTERVAL = Duration.ofSeconds(1);
	private static final Duration SHUTDOWN_LIMIT = Duration.ofSeconds(5);

	private final LiveTwins liveTwins;
	private final SnapshotRepository repository;
	private final Logger log;
	private final ScheduledThreadPoolExecutor writer;
	/** Per machine: whether a write is already on its way, so that there is never more than one. */
	private final AtomicBoolean[] writePending = new AtomicBoolean[Machine.values().length];

	// Used by the writer thread only.
	private final Long[] lastWriteAt = new Long[Machine.values().length];
	private final TwinSnapshot[] lastStored = new TwinSnapshot[Machine.values().length];
	private int failedWritesInARow;

	@Autowired
	public SnapshotWriter(LiveTwins liveTwins, SnapshotRepository repository) {
		this(liveTwins, repository, LoggerFactory.getLogger(SnapshotWriter.class));
	}

	SnapshotWriter(LiveTwins liveTwins, SnapshotRepository repository, Logger log) {
		this.liveTwins = liveTwins;
		this.repository = repository;
		this.log = log;
		for (int i = 0; i < writePending.length; i++) {
			writePending[i] = new AtomicBoolean();
		}
		restore();
		writer = new ScheduledThreadPoolExecutor(1, task -> new Thread(task, "snapshot-writer"));
		// Only from here on, so that restoring is not taken for a change.
		liveTwins.addListener(this::onTwinChanged);
	}

	private void restore() {
		Map<Machine, TwinSnapshot> latest;
		try {
			latest = repository.latestPerMachine();
		}
		catch (SQLException e) {
			throw new IllegalStateException("Cannot restore the live twins from the database", e);
		}
		latest.forEach((machine, twin) -> {
			liveTwins.restore(machine, twin);
			lastStored[machine.ordinal()] = twin;
		});
		log.info("Restored {} of {} live twins from their latest snapshots", latest.size(), Machine.values().length);
	}

	/** Runs on the thread that processes messages, so it only notes that there is something to write. */
	private void onTwinChanged(TwinSnapshot twin) {
		Machine machine = Machine.byName(twin.machineName()).orElseThrow();
		if (writePending[machine.ordinal()].compareAndSet(false, true)) {
			try {
				writer.execute(() -> scheduleWrite(machine));
			}
			catch (RejectedExecutionException e) {
				log.warn("A change of {} arrived while shutting down and is not stored", machine.machineName());
			}
		}
	}

	private void scheduleWrite(Machine machine) {
		Long last = lastWriteAt[machine.ordinal()];
		long delay = last == null ? 0 : Math.max(0, last + MIN_INTERVAL.toNanos() - System.nanoTime());
		try {
			writer.schedule(() -> write(machine), delay, TimeUnit.NANOSECONDS);
		}
		catch (RejectedExecutionException e) {
			log.warn("The latest values of {} could not be stored before shutting down", machine.machineName());
		}
	}

	private void write(Machine machine) {
		int index = machine.ordinal();
		// Cleared before the twin is read: a change from now on asks for another write.
		writePending[index].set(false);
		TwinSnapshot twin = liveTwins.get(machine);
		if (twin == lastStored[index]) {
			return;
		}
		lastWriteAt[index] = System.nanoTime();
		try {
			repository.save(twin);
		}
		catch (SQLException | RuntimeException e) {
			// One entry per series of failures: while the database is away, every retry fails.
			if (failedWritesInARow++ == 0) {
				log.error("Cannot store a snapshot of {}; retrying until it works. Ingestion continues",
						machine.machineName(), e);
			}
			if (writePending[index].compareAndSet(false, true)) {
				scheduleWrite(machine);
			}
			return;
		}
		lastStored[index] = twin;
		if (failedWritesInARow > 0) {
			log.info("Snapshots are being stored again after {} failed writes", failedWritesInARow);
			failedWritesInARow = 0;
		}
	}

	/** Stores what is still waiting, each at its due time, then stops. */
	@Override
	public void close() {
		try {
			// Lets the changes already handed over reach the schedule before no more can be added.
			writer.submit(() -> {
			}).get(SHUTDOWN_LIMIT.toMillis(), TimeUnit.MILLISECONDS);
		}
		catch (RejectedExecutionException e) {
			return; // already closed
		}
		catch (ExecutionException | TimeoutException e) {
			log.warn("The snapshot writer is not responding: {}", e.toString());
		}
		catch (InterruptedException e) {
			Thread.currentThread().interrupt();
		}
		// Writes that are already scheduled still run.
		writer.shutdown();
		try {
			if (!writer.awaitTermination(SHUTDOWN_LIMIT.toMillis(), TimeUnit.MILLISECONDS)) {
				writer.shutdownNow();
				log.warn("Gave up waiting for the last snapshots to be stored");
			}
		}
		catch (InterruptedException e) {
			writer.shutdownNow();
			Thread.currentThread().interrupt();
		}
	}

	@Override
	public void destroy() {
		close();
	}
}
