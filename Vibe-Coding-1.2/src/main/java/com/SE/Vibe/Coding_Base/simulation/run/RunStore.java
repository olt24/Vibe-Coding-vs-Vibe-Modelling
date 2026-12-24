package com.SE.Vibe.Coding_Base.simulation.run;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Types;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * Runs in the tables {@code simulation_run}, {@code simulation_parameters}, {@code machine_result} and
 * {@code run_package}. Each of the two writes is one transaction. Only simulation data is stored (CON-5).
 */
@Component
public class RunStore implements RunRepository {

	private static final String INSERT_RUN = "INSERT INTO simulation_run (time_created, vector_g,"
			+ " vector_sorting_line_01, vector_conveyor_belt_01, vector_vacuum_gripper_01, vector_vacuum_gripper_02,"
			+ " vector_multi_processing_01, vector_high_bay_01) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

	private static final String SELECT_NEWEST_ID = "SELECT COALESCE(MAX(id), 0) FROM simulation_run";

	private static final String NAME_RUN = "UPDATE simulation_run SET name = ? WHERE id = ?";

	private static final String INSERT_PARAMETERS = "INSERT INTO simulation_parameters (run_id, simulation_days,"
			+ " simulation_hours, simulation_minutes, speed_multiplier, package_generation_interval,"
			+ " machine_power_multipliers) VALUES (?, ?, ?, ?, ?, ?, ?)";

	// Only a run that has not ended yet takes results, so none can be overwritten.
	private static final String END_RUN = "UPDATE simulation_run SET time_ended = ?, duration_ms = ?,"
			+ " expected_packages = ?, generated_packages = ?, estimated_throughput = ?, real_throughput = ?,"
			+ " estimated_time_per_package = ?, real_time_per_package = ?, packages_per_hour = ?, total_energy = ?,"
			+ " hourly_energy = ?, minute_energy = ? WHERE id = ? AND time_ended IS NULL";

	private static final String INSERT_MACHINE_RESULT = "INSERT INTO machine_result (run_id, machine_name, energy,"
			+ " overheating_counter, processed_steps) VALUES (?, ?, ?, ?, ?)";

	private static final String INSERT_PACKAGE = "INSERT INTO run_package (run_id, package_id, colour,"
			+ " created_at_micros, completed_at_micros) VALUES (?, ?, ?, ?, ?)";

	// H2 writes what was committed to disk up to half a second later; this writes it now.
	private static final String SYNC_TO_DISK = "CHECKPOINT SYNC";

	private static final Logger log = LoggerFactory.getLogger(RunStore.class);

	/** How many packages go to the database at once; a year of them is more than half a million. */
	private static final int PACKAGE_BATCH = 1_000;

	private final Database database;
	// Private, so that the application's JSON settings cannot change the stored form.
	private final ObjectMapper json = new ObjectMapper();

	public RunStore(Database database) {
		this.database = database;
	}

	@Override
	public long newestRunId() throws SQLException {
		try (Connection connection = database.connection();
				PreparedStatement query = connection.prepareStatement(SELECT_NEWEST_ID);
				ResultSet result = query.executeQuery()) {
			result.next();
			return result.getLong(1);
		}
	}

	@Override
	public long create(RunParameters parameters, Instant timeCreated) throws SQLException {
		return inTransaction(connection -> {
			long id;
			try (PreparedStatement insert = connection.prepareStatement(INSERT_RUN, Statement.RETURN_GENERATED_KEYS)) {
				insert.setObject(1, timeCreated.atOffset(ZoneOffset.UTC));
				for (int i = 0; i < parameters.parameterVector().size(); i++) {
					insert.setBigDecimal(2 + i, parameters.parameterVector().get(i));
				}
				insert.executeUpdate();
				try (ResultSet keys = insert.getGeneratedKeys()) {
					if (!keys.next()) {
						throw new SQLException("The database generated no ID for the run");
					}
					id = keys.getLong(1);
				}
			}
			try (PreparedStatement name = connection.prepareStatement(NAME_RUN)) {
				name.setString(1, "Run " + id);
				name.setLong(2, id);
				name.executeUpdate();
			}
			try (PreparedStatement insert = connection.prepareStatement(INSERT_PARAMETERS)) {
				insert.setLong(1, id);
				insert.setInt(2, parameters.simulationDays());
				insert.setInt(3, parameters.simulationHours());
				insert.setInt(4, parameters.simulationMinutes());
				insert.setInt(5, parameters.speedMultiplier());
				insert.setBigDecimal(6, parameters.packageGenerationInterval());
				insert.setString(7, asJson(parameters.machinePowerMultipliers()));
				insert.executeUpdate();
			}
			return id;
		});
	}

	@Override
	public void finish(long runId, Instant timeEnded, long durationMillis, RunResults results,
			List<PackageView> packages) throws SQLException {
		inTransaction(connection -> {
			endRun(connection, runId, timeEnded, durationMillis, results);
			insertMachineResults(connection, runId, results);
			insertPackages(connection, runId, packages);
			return null;
		});
	}

	private void endRun(Connection connection, long runId, Instant timeEnded, long durationMillis,
			RunResults results) throws SQLException {
		try (PreparedStatement end = connection.prepareStatement(END_RUN)) {
			end.setObject(1, timeEnded.atOffset(ZoneOffset.UTC));
			end.setLong(2, durationMillis);
			end.setLong(3, results.expectedPackages());
			end.setInt(4, results.generatedPackages());
			end.setLong(5, results.estimatedThroughput());
			end.setDouble(6, results.realThroughput());
			end.setLong(7, results.estimatedTimePerPackage());
			end.setDouble(8, results.realTimePerPackage());
			end.setString(9, asJson(results.packagesPerHour()));
			end.setDouble(10, results.totalEnergy());
			end.setString(11, asJson(results.hourlyEnergy()));
			end.setString(12, asJson(results.minuteEnergy()));
			end.setLong(13, runId);
			if (end.executeUpdate() != 1) {
				throw new SQLException("There is no run " + runId + " that could take results");
			}
		}
	}

	private void insertMachineResults(Connection connection, long runId, RunResults results) throws SQLException {
		try (PreparedStatement insert = connection.prepareStatement(INSERT_MACHINE_RESULT)) {
			for (Machine machine : Machine.values()) {
				insert.setLong(1, runId);
				insert.setString(2, machine.machineName());
				insert.setDouble(3, results.energyPerMachine().get(machine));
				insert.setInt(4, results.overheatingCounter().get(machine));
				insert.setInt(5, results.processedSteps().get(machine));
				insert.addBatch();
			}
			insert.executeBatch();
		}
	}

	private void insertPackages(Connection connection, long runId, List<PackageView> packages) throws SQLException {
		try (PreparedStatement insert = connection.prepareStatement(INSERT_PACKAGE)) {
			int waiting = 0;
			for (PackageView each : packages) {
				insert.setLong(1, runId);
				insert.setInt(2, each.id());
				insert.setString(3, each.colour().name());
				insert.setLong(4, each.createdAtMicros());
				if (each.completedAtMicros() == null) {
					insert.setNull(5, Types.BIGINT);
				}
				else {
					insert.setLong(5, each.completedAtMicros());
				}
				insert.addBatch();
				if (++waiting == PACKAGE_BATCH) {
					insert.executeBatch();
					waiting = 0;
				}
			}
			if (waiting > 0) {
				insert.executeBatch();
			}
		}
	}

	private String asJson(Object value) {
		try {
			return json.writeValueAsString(value);
		}
		catch (IOException e) {
			throw new IllegalStateException("Cannot write a value of a run as JSON", e);
		}
	}

	@FunctionalInterface
	private interface Work<T> {

		T on(Connection connection) throws SQLException;
	}

	/**
	 * Commits what the work did if it ends normally, and otherwise leaves nothing of it. When this
	 * returns, the work is on disk: a run reported as stored is still there after a crash a moment later.
	 */
	private <T> T inTransaction(Work<T> work) throws SQLException {
		try (Connection connection = database.connection()) {
			connection.setAutoCommit(false);
			boolean committed = false;
			try {
				T result = work.on(connection);
				connection.commit();
				committed = true;
				syncToDisk(connection);
				return result;
			}
			finally {
				// Also after an Error, such as a lack of memory, and before the connection is reused.
				if (!committed) {
					connection.rollback();
				}
				connection.setAutoCommit(true);
			}
		}
	}

	private static void syncToDisk(Connection connection) {
		try (PreparedStatement sync = connection.prepareStatement(SYNC_TO_DISK)) {
			sync.execute();
		}
		catch (SQLException e) {
			// The commit stands, so the run counts as stored.
			log.warn("A run is stored, but writing it to disk at once failed; a crash now could lose it", e);
		}
	}
}
