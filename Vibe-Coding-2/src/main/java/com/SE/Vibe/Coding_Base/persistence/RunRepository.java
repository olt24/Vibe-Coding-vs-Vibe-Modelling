package com.SE.Vibe.Coding_Base.persistence;

import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Types;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.optimization.PastRun;
import com.SE.Vibe.Coding_Base.optimization.PastRuns;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * The stored simulation runs (SRS Table 5.1). The values that Table 5.1 computes
 * when shown, such as completed packages, are not stored; the package records
 * they come from are (PLAN.md I-15).
 */
@Component
public class RunRepository implements RunStore, PastRuns {

	private static final Logger log = LoggerFactory.getLogger(RunRepository.class);

	/** Packages are written this many at a time, as a long run has hundreds of thousands. */
	private static final int BATCH_SIZE = 1_000;

	// The name holds the ID, which is known only after the insert.
	private static final String INSERT_RUN =
			"INSERT INTO simulation_run (name, time_created, param_generation_interval, param_sorting_line_01, "
					+ "param_conveyor_belt_01, param_vacuum_gripper_01, param_vacuum_gripper_02, "
					+ "param_multi_processing_01, param_high_bay_01) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

	private static final String NAME_RUN = "UPDATE simulation_run SET name = ? WHERE id = ?";

	private static final String INSERT_PARAMETERS =
			"INSERT INTO simulation_parameters (run_id, simulation_days, simulation_hours, simulation_minutes, "
					+ "speed_multiplier, package_generation_interval, machine_power_multipliers) "
					+ "VALUES (?, ?, ?, ?, ?, ?, ?)";

	// Only a run that has not ended yet: results are written once and never replaced.
	private static final String COMPLETE_RUN =
			"UPDATE simulation_run SET time_ended = ?, duration_ms = ?, expected_packages = ?, "
					+ "generated_packages = ?, estimated_throughput = ?, real_throughput = ?, "
					+ "estimated_time_per_package = ?, real_time_per_package = ?, packages_per_hour = ?, "
					+ "total_energy_wh = ?, energy_per_hour_wh = ?, energy_per_minute_wh = ? "
					+ "WHERE id = ? AND time_ended IS NULL";

	private static final String INSERT_MACHINE_RESULT =
			"INSERT INTO machine_result (run_id, machine_name, energy_wh, overheating_counter, processed_steps) "
					+ "VALUES (?, ?, ?, ?, ?)";

	private static final String INSERT_PACKAGE =
			"INSERT INTO run_package (run_id, package_id, colour, created_micros, completed_micros) "
					+ "VALUES (?, ?, ?, ?, ?)";

	private static final String SELECT_LAST_ID = "SELECT MAX(id) FROM simulation_run";

	private static final String COUNT_RUNS = "SELECT COUNT(*) FROM simulation_run";

	// The list and the recent runs read neither a series nor the packages, which can be large.
	private static final String SELECT_PAGE =
			"SELECT r.id, r.name, r.time_created, r.time_ended, r.duration_ms, p.speed_multiplier, "
					+ "r.param_generation_interval, r.param_sorting_line_01, r.param_conveyor_belt_01, "
					+ "r.param_vacuum_gripper_01, r.param_vacuum_gripper_02, r.param_multi_processing_01, "
					+ "r.param_high_bay_01 "
					+ "FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id "
					+ "ORDER BY r.id DESC OFFSET ? ROWS FETCH NEXT ? ROWS ONLY";

	private static final String SELECT_RECENT =
			"SELECT id, name, time_created, time_ended, duration_ms, real_throughput, total_energy_wh, "
					+ "expected_packages, generated_packages "
					+ "FROM simulation_run ORDER BY id DESC FETCH FIRST ? ROWS ONLY";

	private static final String SELECT_RUN =
			"SELECT r.id, r.name, r.time_created, r.time_ended, r.duration_ms, p.simulation_days, "
					+ "p.simulation_hours, p.simulation_minutes, p.speed_multiplier, "
					+ "p.package_generation_interval, p.machine_power_multipliers, r.expected_packages, "
					+ "r.generated_packages, r.estimated_throughput, r.real_throughput, "
					+ "r.estimated_time_per_package, r.real_time_per_package, r.packages_per_hour, "
					+ "r.total_energy_wh, r.energy_per_hour_wh, r.energy_per_minute_wh "
					+ "FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id WHERE r.id = ?";

	private static final String SELECT_PARAMETERS =
			"SELECT simulation_days, simulation_hours, simulation_minutes, speed_multiplier, "
					+ "package_generation_interval, machine_power_multipliers "
					+ "FROM simulation_parameters WHERE run_id = ?";

	// Every run, in one query: the vector, what predictions use of the results, and T.
	private static final String SELECT_PAST_RUNS =
			"SELECT r.id, r.param_generation_interval, r.param_sorting_line_01, r.param_conveyor_belt_01, "
					+ "r.param_vacuum_gripper_01, r.param_vacuum_gripper_02, r.param_multi_processing_01, "
					+ "r.param_high_bay_01, r.generated_packages, r.total_energy_wh, p.simulation_days, "
					+ "p.simulation_hours, p.simulation_minutes "
					+ "FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id";

	/** The values of a parameter vector: g and a multiplier for each machine. */
	private static final int VECTOR_LENGTH = 7;

	private static final String SELECT_MACHINE_RESULTS =
			"SELECT machine_name, energy_wh, overheating_counter, processed_steps FROM machine_result "
					+ "WHERE run_id = ?";

	// The database adds the records up, as a long run has hundreds of thousands. All it
	// needs is in the index run_package_totals. Visible so that a test can check that.
	static final String SELECT_PACKAGE_TOTALS =
			"SELECT colour, COUNT(*), COUNT(completed_micros), SUM(completed_micros - created_micros) "
					+ "FROM run_package WHERE run_id = ? GROUP BY colour";

	/** The first column of the six multipliers in {@link #SELECT_PAGE}. */
	private static final int FIRST_MULTIPLIER_COLUMN = 8;

	/** The runs of the comparison (SRS ANA-2). */
	private static final int RECENT_RUNS = 3;

	// H2 writes what is committed to disk up to 500 ms later. A run must also
	// survive a crash right after it has been stored, so it is written at once.
	private static final String WRITE_TO_DISK = "CHECKPOINT SYNC";

	/** Work that belongs together: all of it is stored or none of it. */
	private interface Transaction<T> {
		T run(Connection connection) throws SQLException;
	}

	private final ObjectMapper json = new ObjectMapper();
	private final Database database;
	/**
	 * The last run stored before this object was made, which is before any run can
	 * start. A run without an end up to this one was left unfinished earlier. A later
	 * one was started now, and lacks its end only for as long as it goes on.
	 */
	private final long lastEarlierId;

	public RunRepository(Database database) {
		this.database = database;
		try (Connection connection = database.connect();
				PreparedStatement query = connection.prepareStatement(SELECT_LAST_ID);
				ResultSet result = query.executeQuery()) {
			result.next();
			// 0 if there is no run.
			lastEarlierId = result.getLong(1);
		} catch (SQLException failure) {
			throw new IllegalStateException("The stored runs could not be read", failure);
		}
	}

	/** @return the number of stored runs */
	public long count() throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement query = connection.prepareStatement(COUNT_RUNS);
				ResultSet result = query.executeQuery()) {
			result.next();
			return result.getLong(1);
		}
	}

	/** @return the runs of a page, newest first; pages count from 0 */
	public List<RunSummary> page(long page, int size) throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement query = connection.prepareStatement(SELECT_PAGE)) {
			query.setLong(1, page * size);
			query.setInt(2, size);
			try (ResultSet row = query.executeQuery()) {
				List<RunSummary> runs = new ArrayList<>();
				while (row.next()) {
					int changed = 0;
					for (int column = FIRST_MULTIPLIER_COLUMN; column < FIRST_MULTIPLIER_COLUMN + 6; column++) {
						if (row.getBigDecimal(column).compareTo(BigDecimal.ONE) != 0) {
							changed++;
						}
					}
					runs.add(new RunSummary(row.getLong(1), row.getString(2), state(row), instant(row, 3),
							row.getObject(5, Long.class), row.getInt(6), row.getBigDecimal(7), changed));
				}
				return runs;
			}
		}
	}

	/** @return the three newest runs, or all if there are fewer, newest first */
	public List<RecentRun> recent() throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement query = connection.prepareStatement(SELECT_RECENT)) {
			query.setInt(1, RECENT_RUNS);
			try (ResultSet row = query.executeQuery()) {
				List<RecentRun> runs = new ArrayList<>();
				while (row.next()) {
					Long expected = row.getObject(8, Long.class);
					Long generated = row.getObject(9, Long.class);
					// A run that has ended expects at least one package.
					Double difference = expected == null ? null : (generated - expected) * 100.0 / expected;
					runs.add(new RecentRun(row.getLong(1), row.getString(2), state(row), instant(row, 3),
							row.getObject(5, Long.class), row.getObject(6, Double.class),
							row.getObject(7, Double.class), expected, generated, difference));
				}
				return runs;
			}
		}
	}

	/** @return the run with the ID, if there is one */
	public Optional<StoredRun> find(long id) throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement query = connection.prepareStatement(SELECT_RUN)) {
			query.setLong(1, id);
			try (ResultSet row = query.executeQuery()) {
				if (!row.next()) {
					return Optional.empty();
				}
				RunParameters parameters = new RunParameters(row.getInt(6), row.getInt(7), row.getInt(8),
						row.getInt(9), row.getBigDecimal(10), readMultipliers(row.getString(11)));
				RunState state = state(row);
				// No transaction is needed: an end is stored all at once, and its rows are read
				// only when the run shows it.
				RunReport results = state == RunState.ENDED ? report(connection, id, storedResults(row)) : null;
				return Optional.of(new StoredRun(row.getLong(1), row.getString(2), state, instant(row, 3),
						instant(row, 4), row.getObject(5, Long.class), parameters, results));
			}
		}
	}

	@Override
	public Optional<RunParameters> parametersOf(long runId) throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement query = connection.prepareStatement(SELECT_PARAMETERS)) {
			query.setLong(1, runId);
			try (ResultSet row = query.executeQuery()) {
				return row.next()
						? Optional.of(new RunParameters(row.getInt(1), row.getInt(2), row.getInt(3), row.getInt(4),
								row.getBigDecimal(5), readMultipliers(row.getString(6))))
						: Optional.empty();
			}
		}
	}

	@Override
	public List<PastRun> pastRuns() throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement query = connection.prepareStatement(SELECT_PAST_RUNS);
				ResultSet row = query.executeQuery()) {
			List<PastRun> runs = new ArrayList<>();
			while (row.next()) {
				List<BigDecimal> vector = new ArrayList<>(VECTOR_LENGTH);
				for (int i = 0; i < VECTOR_LENGTH; i++) {
					vector.add(row.getBigDecimal(2 + i));
				}
				int minutes = row.getInt(11) * 24 * 60 + row.getInt(12) * 60 + row.getInt(13);
				runs.add(PastRun.of(row.getLong(1), vector, row.getObject(9, Long.class),
						row.getObject(10, Double.class), minutes));
			}
			return runs;
		}
	}

	/** Of a row of {@link #SELECT_RUN} that has an end. */
	private RunReport.Stored storedResults(ResultSet row) throws SQLException {
		return new RunReport.Stored(row.getLong(12), row.getLong(13), row.getLong(14), row.getDouble(15),
				row.getLong(16), row.getDouble(17), read(row.getString(18), new TypeReference<List<Integer>>() {
				}), row.getDouble(19), read(row.getString(20), new TypeReference<List<Double>>() {
				}), read(row.getString(21), new TypeReference<List<Double>>() {
				}));
	}

	private static RunReport report(Connection connection, long runId, RunReport.Stored stored) throws SQLException {
		List<RunReport.StoredMachine> machines = new ArrayList<>();
		try (PreparedStatement query = connection.prepareStatement(SELECT_MACHINE_RESULTS)) {
			query.setLong(1, runId);
			try (ResultSet row = query.executeQuery()) {
				while (row.next()) {
					machines.add(new RunReport.StoredMachine(row.getString(1), row.getDouble(2), row.getInt(3),
							row.getLong(4)));
				}
			}
		}
		List<RunReport.ColourTotals> colours = new ArrayList<>();
		try (PreparedStatement query = connection.prepareStatement(SELECT_PACKAGE_TOTALS)) {
			query.setLong(1, runId);
			try (ResultSet row = query.executeQuery()) {
				while (row.next()) {
					// Null if none of the colour is completed. Added up as a decimal, which cannot overflow.
					BigDecimal leadMicros = row.getBigDecimal(4);
					colours.add(new RunReport.ColourTotals(PackageColor.valueOf(row.getString(1)), row.getLong(2),
							row.getLong(3), leadMicros == null ? 0 : leadMicros.longValueExact()));
				}
			}
		}
		return RunReport.of(stored, machines, colours);
	}

	/** Of a row that has the ID in column 1 and the end time in column 4. */
	private RunState state(ResultSet row) throws SQLException {
		if (row.getObject(4) != null) {
			return RunState.ENDED;
		}
		return row.getLong(1) > lastEarlierId ? RunState.ACTIVE : RunState.INTERRUPTED;
	}

	private static Instant instant(ResultSet row, int column) throws SQLException {
		OffsetDateTime time = row.getObject(column, OffsetDateTime.class);
		return time == null ? null : time.toInstant();
	}

	/** In the order in which they were written, which is process order, with their decimal. */
	private LinkedHashMap<String, BigDecimal> readMultipliers(String stored) {
		return read(stored, new TypeReference<LinkedHashMap<String, BigDecimal>>() {
		});
	}

	private <T> T read(String stored, TypeReference<T> type) {
		try {
			return json.readValue(stored, type);
		} catch (JsonProcessingException failure) {
			throw new IllegalStateException("A stored value of a run cannot be read", failure);
		}
	}

	@Override
	public long create(Instant timeCreated, RunParameters parameters) throws SQLException {
		return inTransaction(connection -> {
			long id = insertRun(connection, timeCreated, parameters.vector());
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
				insert.setString(7, write(parameters.machinePowerMultipliers()));
				insert.executeUpdate();
			}
			return id;
		});
	}

	private static long insertRun(Connection connection, Instant timeCreated, List<BigDecimal> vector)
			throws SQLException {
		try (PreparedStatement insert = connection.prepareStatement(INSERT_RUN, new String[] { "id" })) {
			insert.setString(1, "");
			insert.setObject(2, utc(timeCreated));
			for (int i = 0; i < vector.size(); i++) {
				insert.setBigDecimal(3 + i, vector.get(i));
			}
			insert.executeUpdate();
			try (ResultSet keys = insert.getGeneratedKeys()) {
				if (!keys.next()) {
					throw new SQLException("The database gave the run no ID");
				}
				return keys.getLong(1);
			}
		}
	}

	@Override
	public void complete(long runId, Instant timeEnded, long durationMillis, RunResults results,
			List<PackageView> packages) throws SQLException {
		inTransaction(connection -> {
			completeRun(connection, runId, timeEnded, durationMillis, results);
			insertMachineResults(connection, runId, results);
			insertPackages(connection, runId, packages);
			return null;
		});
	}

	private void completeRun(Connection connection, long runId, Instant timeEnded, long durationMillis,
			RunResults results) throws SQLException {
		try (PreparedStatement update = connection.prepareStatement(COMPLETE_RUN)) {
			update.setObject(1, utc(timeEnded));
			update.setLong(2, durationMillis);
			update.setLong(3, results.expectedPackages());
			update.setLong(4, results.generatedPackages());
			update.setLong(5, results.estimatedThroughput());
			update.setDouble(6, results.realThroughput());
			update.setLong(7, results.estimatedTimePerPackage());
			update.setDouble(8, results.realTimePerPackage());
			update.setString(9, write(results.packagesPerHour()));
			update.setDouble(10, results.totalEnergyWh());
			update.setString(11, write(results.energyPerHourWh()));
			update.setString(12, write(results.energyPerMinuteWh()));
			update.setLong(13, runId);
			if (update.executeUpdate() != 1) {
				throw new SQLException("Run " + runId + " does not exist or has already ended");
			}
		}
	}

	private static void insertMachineResults(Connection connection, long runId, RunResults results)
			throws SQLException {
		try (PreparedStatement insert = connection.prepareStatement(INSERT_MACHINE_RESULT)) {
			for (RunResults.MachineResult machine : results.machines()) {
				insert.setLong(1, runId);
				insert.setString(2, machine.machine().machineName());
				insert.setDouble(3, machine.energyWh());
				insert.setInt(4, machine.overheatingCounter());
				insert.setLong(5, machine.processedSteps());
				insert.addBatch();
			}
			insert.executeBatch();
		}
	}

	private static void insertPackages(Connection connection, long runId, List<PackageView> packages)
			throws SQLException {
		try (PreparedStatement insert = connection.prepareStatement(INSERT_PACKAGE)) {
			int waiting = 0;
			for (PackageView parcel : packages) {
				insert.setLong(1, runId);
				insert.setInt(2, parcel.id());
				insert.setString(3, parcel.colour().name());
				insert.setLong(4, parcel.createdMicros());
				if (parcel.completed()) {
					insert.setLong(5, parcel.completedMicros());
				} else {
					insert.setNull(5, Types.BIGINT);
				}
				insert.addBatch();
				if (++waiting == BATCH_SIZE) {
					insert.executeBatch();
					waiting = 0;
				}
			}
			if (waiting > 0) {
				insert.executeBatch();
			}
		}
	}

	private <T> T inTransaction(Transaction<T> transaction) throws SQLException {
		try (Connection connection = database.connect()) {
			connection.setAutoCommit(false);
			try {
				T result = transaction.run(connection);
				connection.commit();
				writeToDisk(connection);
				return result;
			} catch (SQLException | RuntimeException failure) {
				connection.rollback();
				throw failure;
			}
		}
	}

	private void writeToDisk(Connection connection) {
		try (PreparedStatement write = connection.prepareStatement(WRITE_TO_DISK)) {
			write.execute();
		} catch (SQLException failure) {
			// The data is committed; H2 writes it by itself shortly after.
			log.warn("The database could not write a run to disk at once", failure);
		}
	}

	private String write(Object value) {
		try {
			return json.writeValueAsString(value);
		} catch (JsonProcessingException failure) {
			throw new IllegalStateException("A value of a run cannot be written as JSON", failure);
		}
	}

	private static OffsetDateTime utc(Instant instant) {
		return OffsetDateTime.ofInstant(instant, ZoneOffset.UTC);
	}
}
