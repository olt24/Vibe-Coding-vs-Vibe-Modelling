package com.SE.Vibe.Coding_Base.persistence;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Types;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * The table {@code machine_snapshot}: one row per stored twin value, with the type-specific attributes
 * as JSON text. Rows are never changed or removed.
 */
@Component
public class SnapshotStore {

	static final String INSERT = "INSERT INTO machine_snapshot (machine_name, state, recorded_at, attributes) "
			+ "VALUES (?, ?, ?, ?)";

	/** The order matches the index (machine_name, id DESC), so one row is read. */
	static final String SELECT_LATEST = "SELECT state, recorded_at, attributes FROM machine_snapshot "
			+ "WHERE machine_name = ? ORDER BY machine_name, id DESC FETCH FIRST ROW ONLY";

	private static final Logger LOG = LoggerFactory.getLogger(SnapshotStore.class);
	private static final ObjectMapper JSON = new ObjectMapper();

	private final Database database;

	public SnapshotStore(Database database) {
		this.database = database;
	}

	public void insert(Twin twin) throws SQLException {
		String attributes;
		try {
			attributes = JSON.writeValueAsString(twin.attributes());
		}
		catch (JsonProcessingException ex) {
			throw new IllegalStateException("Cannot write the attributes of " + twin.machine().machineName(), ex);
		}
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection.prepareStatement(INSERT)) {
			statement.setString(1, twin.machine().machineName());
			statement.setString(2, twin.state().name());
			if (twin.timestamp() == null) {
				statement.setNull(3, Types.TIMESTAMP_WITH_TIMEZONE);
			}
			else {
				statement.setObject(3, OffsetDateTime.ofInstant(twin.timestamp(), ZoneOffset.UTC));
			}
			statement.setString(4, attributes);
			statement.executeUpdate();
		}
	}

	/**
	 * The machine's newest snapshot as a twin. A stored value that cannot be read is replaced by the
	 * initial value, with a warning.
	 */
	public Optional<Twin> latest(Machine machine) throws SQLException {
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection.prepareStatement(SELECT_LATEST)) {
			statement.setString(1, machine.machineName());
			try (ResultSet row = statement.executeQuery()) {
				if (!row.next()) {
					return Optional.empty();
				}
				OffsetDateTime recordedAt = row.getObject(2, OffsetDateTime.class);
				Instant timestamp = recordedAt == null ? null : recordedAt.toInstant();
				return Optional.of(new Twin(machine, readState(machine, row.getString(1)), timestamp,
						readAttributes(machine, row.getString(3))));
			}
		}
	}

	private static MachineState readState(Machine machine, String stored) {
		for (MachineState state : MachineState.values()) {
			if (state.name().equals(stored)) {
				return state;
			}
		}
		LOG.warn("The stored state of {} is unreadable; using IDLE", machine.machineName());
		return MachineState.IDLE;
	}

	/** Exactly the attributes of the machine's type; others that may be stored are ignored. */
	private static Map<String, Object> readAttributes(Machine machine, String json) {
		JsonNode stored;
		try {
			stored = JSON.readTree(json);
		}
		catch (JsonProcessingException ex) {
			stored = JSON.missingNode();
		}
		Map<String, Object> attributes = new LinkedHashMap<>(machine.type().initialAttributes());
		for (String name : machine.type().initialAttributes().keySet()) {
			JsonNode node = stored.get(name);
			Class<?> type = machine.type().valueType(name);
			if (node != null && node.isNull() && type.isEnum()) {
				attributes.put(name, null);
				continue;
			}
			Object value = node == null ? null : readValue(node, type);
			if (value == null) {
				LOG.warn("The stored attribute {} of {} is missing or unreadable; using its initial value", name,
						machine.machineName());
			}
			else {
				attributes.put(name, value);
			}
		}
		return attributes;
	}

	/** The value as the class that the signal rules produce, or null if it is not of that type. */
	private static Object readValue(JsonNode node, Class<?> type) {
		boolean wholeNumber = node.isIntegralNumber() && node.canConvertToLong();
		if (type == Boolean.class) {
			return node.isBoolean() ? node.booleanValue() : null;
		}
		if (type == Long.class) {
			return wholeNumber ? node.longValue() : null;
		}
		if (type == Double.class) {
			return node.isNumber() ? node.doubleValue() : null;
		}
		if (type == Number.class) {
			if (wholeNumber) {
				return node.longValue();
			}
			return node.isNumber() ? node.doubleValue() : null;
		}
		for (Object constant : type.getEnumConstants()) {
			if (((Enum<?>) constant).name().equals(node.textValue())) {
				return constant;
			}
		}
		return null;
	}
}
