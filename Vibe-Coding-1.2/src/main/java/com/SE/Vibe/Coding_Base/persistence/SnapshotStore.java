package com.SE.Vibe.Coding_Base.persistence;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineType;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * Snapshots in the table {@code machine_snapshot}. Only what a twin holds is stored: machine data and
 * nothing about people, clients or the network (CON-5).
 */
@Component
public class SnapshotStore implements SnapshotRepository {

	private static final String INSERT =
			"INSERT INTO machine_snapshot (machine_name, state, twin_timestamp, attributes) VALUES (?, ?, ?, ?)";

	// Ordered like the index on (machine_name, id DESC), so the database stops at its first entry.
	static final String SELECT_LATEST = "SELECT state, twin_timestamp, attributes FROM machine_snapshot"
			+ " WHERE machine_name = ? ORDER BY machine_name, id DESC FETCH FIRST ROW ONLY";

	private final Logger log;
	private final Database database;
	// Private, so that the application's JSON settings cannot change the stored form.
	private final ObjectMapper json = new ObjectMapper();

	@Autowired
	public SnapshotStore(Database database) {
		this(database, LoggerFactory.getLogger(SnapshotStore.class));
	}

	SnapshotStore(Database database, Logger log) {
		this.database = database;
		this.log = log;
	}

	@Override
	public void save(TwinSnapshot twin) throws SQLException {
		String attributes;
		try {
			attributes = json.writeValueAsString(twin.attributes());
		}
		catch (IOException e) {
			throw new IllegalStateException("Cannot write the attributes of " + twin.machineName() + " as JSON", e);
		}
		try (Connection connection = database.connection();
				PreparedStatement insert = connection.prepareStatement(INSERT)) {
			insert.setString(1, twin.machineName());
			insert.setString(2, twin.state().name());
			insert.setObject(3, twin.timestamp() == null ? null : twin.timestamp().atOffset(ZoneOffset.UTC));
			insert.setString(4, attributes);
			insert.executeUpdate();
		}
	}

	@Override
	public Map<Machine, TwinSnapshot> latestPerMachine() throws SQLException {
		Map<Machine, TwinSnapshot> latest = new EnumMap<>(Machine.class);
		try (Connection connection = database.connection();
				PreparedStatement query = connection.prepareStatement(SELECT_LATEST)) {
			for (Machine machine : Machine.values()) {
				query.setString(1, machine.machineName());
				try (ResultSet row = query.executeQuery()) {
					if (row.next()) {
						latest.put(machine, read(machine, row));
					}
				}
			}
		}
		return latest;
	}

	private TwinSnapshot read(Machine machine, ResultSet row) throws SQLException {
		OffsetDateTime stored = row.getObject(2, OffsetDateTime.class);
		Instant timestamp = stored == null ? null : stored.toInstant();
		return new TwinSnapshot(machine.machineName(), readState(machine, row.getString(1)), timestamp,
				readAttributes(machine, row.getString(3)));
	}

	private TwinState readState(Machine machine, String stored) {
		for (TwinState state : TwinState.values()) {
			if (state.name().equals(stored)) {
				return state;
			}
		}
		log.warn("The stored snapshot of {} has an unknown state; using {}", machine.machineName(), TwinState.IDLE);
		return TwinState.IDLE;
	}

	/** Rebuilds the attributes of the machine's type; what cannot be read keeps its initial value. */
	private Map<String, Object> readAttributes(Machine machine, String stored) {
		Map<String, Object> attributes = new LinkedHashMap<>(machine.type().initialAttributes());
		JsonNode document;
		try {
			document = json.readTree(stored);
		}
		catch (IOException e) {
			document = null;
		}
		if (document == null || !document.isObject()) {
			log.warn("Cannot read the stored attributes of {}; using the initial values", machine.machineName());
			return attributes;
		}
		for (Map.Entry<String, Object> attribute : attributes.entrySet()) {
			String name = attribute.getKey();
			JsonNode value = document.get(name);
			Class<? extends Enum<?>> enumeration = MachineType.enumerationOf(name);
			if (value != null && value.isNull() && enumeration != null) {
				attribute.setValue(null);
				continue;
			}
			Object converted = value == null ? null
					: convert(machine.type(), enumeration, attribute.getValue(), value);
			if (converted == null) {
				log.warn("Cannot read the stored attribute {} of {}; using its initial value", name,
						machine.machineName());
			}
			else {
				attribute.setValue(converted);
			}
		}
		return attributes;
	}

	/**
	 * A stored JSON value as the Java type the attribute has in a live twin, or null if it does not fit.
	 * JSON alone does not tell these types apart.
	 */
	private static Object convert(MachineType type, Class<? extends Enum<?>> enumeration, Object initial,
			JsonNode value) {
		if (enumeration != null) {
			for (Enum<?> constant : enumeration.getEnumConstants()) {
				if (value.isTextual() && constant.name().equals(value.textValue())) {
					return constant;
				}
			}
			return null;
		}
		if (initial instanceof Boolean) {
			return value.isBoolean() ? value.booleanValue() : null;
		}
		if (!value.isNumber() || !Double.isFinite(value.doubleValue())) {
			return null;
		}
		if (initial instanceof Double) {
			return value.doubleValue();
		}
		if (value.isIntegralNumber() && value.canConvertToLong()) {
			return value.longValue();
		}
		// Only the raw counts of the high bay may be anything but whole numbers that fit a long.
		return type == MachineType.HIGH_BAY ? value.doubleValue() : null;
	}
}
