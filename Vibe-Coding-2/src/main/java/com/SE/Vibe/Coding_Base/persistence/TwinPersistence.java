package com.SE.Vibe.Coding_Base.persistence;

import java.sql.SQLException;
import java.time.Duration;

import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

/**
 * Keeps the live twins across restarts. When it is created it restores them and
 * starts to store their changes. Creating happens before any lifecycle starts,
 * so the twins are restored before the MQTT subscription and the web server.
 */
@Component
public class TwinPersistence implements SmartLifecycle {

	private static final Logger log = LoggerFactory.getLogger(TwinPersistence.class);

	/** At most one snapshot per machine in this time. */
	private static final Duration WRITE_INTERVAL = Duration.ofSeconds(1);
	private static final Duration LAST_WRITES_LIMIT = Duration.ofSeconds(5);

	/**
	 * Components stop in the order of falling phases. This one is below the MQTT
	 * subscriber and the web server, so it stops after both, when no further
	 * message can change a twin, and before the database is closed.
	 */
	private static final int PHASE = Integer.MAX_VALUE - 1_000;

	private final SnapshotWriter writer;
	private volatile boolean running;

	public TwinPersistence(LiveTwinStore twins, SnapshotRepository snapshots) {
		restore(twins, snapshots);
		writer = new SnapshotWriter(twins::read, snapshots::insert, WRITE_INTERVAL,
				LoggerFactory.getLogger(SnapshotWriter.class));
		// Registered after restoring: restored twins are not stored again.
		twins.addListener(twin -> writer.changed(Machine.byName(twin.machineName()).orElseThrow()));
	}

	private static void restore(LiveTwinStore twins, SnapshotRepository snapshots) {
		for (Machine machine : Machine.values()) {
			try {
				snapshots.findLatest(machine).ifPresent(twins::restore);
			} catch (IllegalArgumentException unreadable) {
				// The record stays; the twin starts as if it had none.
				log.error("The latest snapshot of {} is unreadable; the twin starts with its initial values",
						machine.machineName(), unreadable);
			} catch (SQLException failure) {
				throw new IllegalStateException("The live twins could not be restored", failure);
			}
		}
	}

	@Override
	public void start() {
		running = true;
	}

	/** Returns when the pending snapshots are stored, which takes about a second at most. */
	@Override
	public void stop() {
		running = false;
		writer.stop(LAST_WRITES_LIMIT);
	}

	@Override
	public boolean isRunning() {
		return running;
	}

	@Override
	public int getPhase() {
		return PHASE;
	}
}
