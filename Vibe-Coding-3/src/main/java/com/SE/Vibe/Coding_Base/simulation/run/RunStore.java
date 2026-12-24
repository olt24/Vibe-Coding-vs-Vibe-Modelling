package com.SE.Vibe.Coding_Base.simulation.run;

import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Types;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.List;
import java.util.function.LongConsumer;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulatedPackage;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.stereotype.Component;

/**
 * Stores simulation runs (SRS Table 5.1): the tables {@code simulation_run},
 * {@code simulation_parameters}, {@code machine_result} and {@code run_package}. A run is written when
 * it starts and completed when it ends, each in one transaction. Nothing of a run is ever removed.
 *
 * <p>When a method returns, what it stored is on disk. A commit alone is not enough for that: H2 writes
 * committed changes to its file up to half a second later, so a backend killed in that moment would
 * lose a run it had already confirmed, and would give its ID to the next one.
 */
@Component
public class RunStore {

	/** How many package records go to the database at a time. */
	static final int PACKAGE_BATCH = 1_000;

	private static final String INSERT_RUN = "INSERT INTO simulation_run (name, time_created, "
			+ "package_generation_interval, m_sorting_line_01, m_conveyor_belt_01, m_vacuum_gripper_01, "
			+ "m_vacuum_gripper_02, m_multi_processing_01, m_high_bay_01) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

	/** The name holds the ID, which exists only once the row does. */
	private static final String NAME_RUN = "UPDATE simulation_run SET name = ? WHERE id = ?";

	private static final String INSERT_PARAMETERS = "INSERT INTO simulation_parameters (run_id, simulation_days, "
			+ "simulation_hours, simulation_minutes, speed_multiplier, package_generation_interval, "
			+ "machine_power_multipliers) VALUES (?, ?, ?, ?, ?, ?, ?)";

	/** Only a run without an end can be ended. */
	private static final String END_RUN = "UPDATE simulation_run SET time_ended = ?, duration_ms = ?, "
			+ "expected_packages = ?, generated_packages = ?, estimated_throughput = ?, real_throughput = ?, "
			+ "estimated_time_per_package = ?, real_time_per_package = ?, packages_per_hour = ?, "
			+ "total_energy_wh = ?, energy_per_hour_wh = ?, energy_per_minute_wh = ? "
			+ "WHERE id = ? AND time_ended IS NULL";

	private static final String SELECT_ENDED = "SELECT time_ended FROM simulation_run WHERE id = ?";

	private static final String INSERT_MACHINE_RESULT = "INSERT INTO machine_result (run_id, machine_name, "
			+ "energy_wh, overheating_counter, processed_steps) VALUES (?, ?, ?, ?, ?)";

	private static final String INSERT_PACKAGE = "INSERT INTO run_package (run_id, package_id, colour, "
			+ "created_at_micros, completed_at_micros) VALUES (?, ?, ?, ?, ?)";

	/** Writes everything committed to the file and has the operating system put it on disk. */
	private static final String WRITE_TO_DISK = "CHECKPOINT SYNC";

	private static final ObjectMapper JSON = new ObjectMapper();

	/** What happens on one connection within one transaction. */
	@FunctionalInterface
	private interface Work<T> {

		T run(Connection connection) throws SQLException;
	}

	private final Database database;

	public RunStore(Database database) {
		this.database = database;
	}

	/** Stores a run that starts now, with its parameters, and returns the ID the database gave it. */
	public long insertStarted(RunParameters parameters, Instant timeCreated) throws SQLException {
		return insertStarted(parameters, timeCreated, runId -> {
		});
	}

	/**
	 * The same, telling the ID as soon as the database has given it. That is before the commit, so nobody
	 * can read the run's row before the ID has been told. If storing fails afterwards, the ID is of no run
	 * that started.
	 */
	public long insertStarted(RunParameters parameters, Instant timeCreated, LongConsumer idGiven)
			throws SQLException {
		return inTransaction(connection -> {
			long runId = insertRun(connection, parameters, timeCreated);
			idGiven.accept(runId);
			try (PreparedStatement statement = connection.prepareStatement(NAME_RUN)) {
				statement.setString(1, "Run " + runId);
				statement.setLong(2, runId);
				statement.executeUpdate();
			}
			try (PreparedStatement statement = connection.prepareStatement(INSERT_PARAMETERS)) {
				statement.setLong(1, runId);
				statement.setInt(2, parameters.simulationDays());
				statement.setInt(3, parameters.simulationHours());
				statement.setInt(4, parameters.simulationMinutes());
				statement.setInt(5, parameters.speedMultiplier());
				statement.setBigDecimal(6, RunParameters.decimal(parameters.packageIntervalTenths()));
				statement.setString(7, json(parameters.multipliersByName()));
				statement.executeUpdate();
			}
			return runId;
		});
	}

	private static long insertRun(Connection connection, RunParameters parameters, Instant timeCreated)
			throws SQLException {
		try (PreparedStatement statement = connection.prepareStatement(INSERT_RUN,
				Statement.RETURN_GENERATED_KEYS)) {
			statement.setString(1, "Run");
			statement.setObject(2, utc(timeCreated));
			List<BigDecimal> vector = parameters.vector();
			for (int i = 0; i < vector.size(); i++) {
				statement.setBigDecimal(3 + i, vector.get(i));
			}
			statement.executeUpdate();
			try (ResultSet keys = statement.getGeneratedKeys()) {
				if (!keys.next()) {
					throw new SQLException("The database gave the run no ID");
				}
				return keys.getLong(1);
			}
		}
	}

	/**
	 * Stores the end of a run: its results, those of the six machines and its packages. Completed packages,
	 * packages per colour, average lead time and energy per package are not stored: they follow from the
	 * package records and the totals (PLAN.md I-15). Storing the end of a run that already has one changes
	 * nothing.
	 */
	public void complete(long runId, Instant timeEnded, long durationMillis, RunResults results,
			List<SimulatedPackage> packages) throws SQLException {
		inTransaction(connection -> {
			if (!endRun(connection, runId, timeEnded, durationMillis, results)) {
				// An earlier attempt got through although it seemed to fail.
				requireEnded(connection, runId);
				return null;
			}
			insertMachineResults(connection, runId, results);
			insertPackages(connection, runId, packages);
			return null;
		});
	}

	private static boolean endRun(Connection connection, long runId, Instant timeEnded, long durationMillis,
			RunResults results) throws SQLException {
		try (PreparedStatement statement = connection.prepareStatement(END_RUN)) {
			statement.setObject(1, utc(timeEnded));
			statement.setLong(2, durationMillis);
			statement.setLong(3, results.expectedPackages());
			statement.setInt(4, results.generatedPackages());
			statement.setLong(5, results.estimatedThroughput());
			statement.setDouble(6, results.realThroughput());
			statement.setLong(7, results.estimatedTimePerPackage());
			statement.setDouble(8, results.realTimePerPackage());
			statement.setString(9, json(results.packagesPerHour()));
			statement.setDouble(10, results.totalEnergyWh());
			statement.setString(11, json(results.energyPerHourWh()));
			statement.setString(12, json(results.energyPerMinuteWh()));
			statement.setLong(13, runId);
			return statement.executeUpdate() == 1;
		}
	}

	private static void requireEnded(Connection connection, long runId) throws SQLException {
		try (PreparedStatement statement = connection.prepareStatement(SELECT_ENDED)) {
			statement.setLong(1, runId);
			try (ResultSet row = statement.executeQuery()) {
				if (!row.next() || row.getObject(1) == null) {
					throw new SQLException("There is no run " + runId + " to end");
				}
			}
		}
	}

	private static void insertMachineResults(Connection connection, long runId, RunResults results)
			throws SQLException {
		try (PreparedStatement statement = connection.prepareStatement(INSERT_MACHINE_RESULT)) {
			for (Machine machine : Machine.values()) {
				statement.setLong(1, runId);
				statement.setString(2, machine.machineName());
				statement.setDouble(3, results.energyPerMachineWh().get(machine));
				statement.setInt(4, results.overheatingEvents().get(machine));
				statement.setInt(5, results.processedSteps().get(machine));
				statement.addBatch();
			}
			statement.executeBatch();
		}
	}

	private static void insertPackages(Connection connection, long runId, List<SimulatedPackage> packages)
			throws SQLException {
		try (PreparedStatement statement = connection.prepareStatement(INSERT_PACKAGE)) {
			int waiting = 0;
			for (SimulatedPackage parcel : packages) {
				statement.setLong(1, runId);
				statement.setInt(2, parcel.id());
				statement.setString(3, parcel.colour().name());
				statement.setLong(4, parcel.createdAtMicros());
				if (parcel.completed()) {
					statement.setLong(5, parcel.completedAtMicros());
				}
				else {
					statement.setNull(5, Types.BIGINT);
				}
				statement.addBatch();
				if (++waiting == PACKAGE_BATCH) {
					statement.executeBatch();
					waiting = 0;
				}
			}
			if (waiting > 0) {
				statement.executeBatch();
			}
		}
	}

	/** Everything or nothing, and on disk when this returns. */
	private <T> T inTransaction(Work<T> work) throws SQLException {
		try (Connection connection = database.getConnection()) {
			connection.setAutoCommit(false);
			boolean committed = false;
			try {
				T result = work.run(connection);
				connection.commit();
				committed = true;
				writeToDisk(connection);
				return result;
			}
			finally {
				if (!committed) {
					connection.rollback();
				}
				// The connection goes back to the pool as it came.
				connection.setAutoCommit(true);
			}
		}
	}

	private static void writeToDisk(Connection connection) throws SQLException {
		try (PreparedStatement statement = connection.prepareStatement(WRITE_TO_DISK)) {
			statement.execute();
		}
	}

	private static OffsetDateTime utc(Instant instant) {
		return OffsetDateTime.ofInstant(instant, ZoneOffset.UTC);
	}

	private static String json(Object value) {
		try {
			return JSON.writeValueAsString(value);
		}
		catch (JsonProcessingException ex) {
			throw new IllegalStateException("Cannot write a value of a run", ex);
		}
	}
}
