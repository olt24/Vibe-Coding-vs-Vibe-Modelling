package com.SE.Vibe.Coding_Base.persistence;

import java.sql.SQLException;
import java.time.Duration;
import java.util.Optional;

import javax.annotation.PreDestroy;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * Keeps the live twins across restarts (SRS ING-8, DAT-1).
 *
 * <p>Order matters. The constructor restores the twins, and all beans are constructed before anything
 * starts: so the twins are restored before the broker subscription and the web server. At shutdown the
 * subscription stops first, then this bean stores what is still waiting, then the database it depends
 * on closes.
 */
@Component
public class SnapshotPersistence {

	/** At most one snapshot per machine in this time. */
	private static final Duration INTERVAL = Duration.ofSeconds(1);

	private static final Logger LOG = LoggerFactory.getLogger(SnapshotPersistence.class);

	private final SnapshotWriter writer;

	public SnapshotPersistence(TwinRegistry registry, SnapshotStore store, MessageProcessor processor)
			throws SQLException {
		restore(registry, store);
		writer = new SnapshotWriter(registry::get, store::insert, INTERVAL, LOG);
		// The processor calls this on the MQTT callback thread; the writer only takes note.
		processor.addListener((previous, current) -> writer.changed(current.machine()));
	}

	/** Puts the twins straight into the registry: no listener runs, so nothing is stored again. */
	private static void restore(TwinRegistry registry, SnapshotStore store) throws SQLException {
		int restored = 0;
		for (Machine machine : Machine.values()) {
			Optional<Twin> latest = store.latest(machine);
			if (latest.isPresent()) {
				registry.put(latest.get());
				restored++;
			}
		}
		LOG.info("Restored {} of {} live twins from their latest snapshots", restored, Machine.values().length);
	}

	@PreDestroy
	void close() {
		writer.close();
	}
}
