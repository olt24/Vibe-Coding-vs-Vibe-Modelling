package com.SE.Vibe.Coding_Base.persistence;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.twin.LiveTwin;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.springframework.stereotype.Component;

/** The stored snapshots of the live twins. Snapshots are only added and read. */
@Component
public class SnapshotRepository {

	private static final String INSERT =
			"INSERT INTO machine_snapshot (machine_name, state, snapshot_timestamp, attributes) VALUES (?, ?, ?, ?)";

	// The highest ID, not the latest time: a clock that is set back must not reorder history.
	private static final String SELECT_LATEST =
			"SELECT state, snapshot_timestamp, attributes FROM machine_snapshot "
					+ "WHERE machine_name = ? ORDER BY id DESC LIMIT 1";

	private final SnapshotCodec codec = new SnapshotCodec();
	private final Database database;

	public SnapshotRepository(Database database) {
		this.database = database;
	}

	void insert(LiveTwin twin) throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement insert = connection.prepareStatement(INSERT)) {
			insert.setString(1, twin.machineName());
			insert.setString(2, twin.state().name());
			insert.setObject(3, OffsetDateTime.ofInstant(twin.timestamp(), ZoneOffset.UTC));
			insert.setString(4, codec.encode(twin.attributes()));
			insert.executeUpdate();
		}
	}

	/**
	 * @return the machine's latest snapshot, if it has one
	 * @throws IllegalArgumentException if that snapshot cannot be turned back into
	 *                                  a twin
	 */
	Optional<LiveTwin> findLatest(Machine machine) throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement select = connection.prepareStatement(SELECT_LATEST)) {
			select.setString(1, machine.machineName());
			try (ResultSet row = select.executeQuery()) {
				if (!row.next()) {
					return Optional.empty();
				}
				return Optional.of(new LiveTwin(machine.machineName(), TwinState.valueOf(row.getString(1)),
						row.getObject(2, OffsetDateTime.class).toInstant(),
						codec.decode(machine, row.getString(3))));
			}
		}
	}
}
