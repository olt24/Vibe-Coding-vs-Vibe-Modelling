package com.SE.Vibe.Coding_Base.analysis;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunService;
import com.SE.Vibe.Coding_Base.simulation.run.RunState;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.stereotype.Component;

/**
 * Reads the stored runs. Every method makes a fixed number of queries, however many runs and packages
 * there are or are asked for: none per run or package.
 */
@Component
public class RunReader {

	private static final String COUNT_RUNS = "SELECT COUNT(*) FROM simulation_run";

	// IDs only increase, so descending IDs are newest first, in the order of the primary key.
	private static final String SELECT_RUNS = "SELECT r.id, r.name, r.time_created, r.time_ended, r.duration_ms,"
			+ " r.vector_sorting_line_01, r.vector_conveyor_belt_01, r.vector_vacuum_gripper_01,"
			+ " r.vector_vacuum_gripper_02, r.vector_multi_processing_01, r.vector_high_bay_01,"
			+ " r.expected_packages, r.generated_packages, r.real_throughput, r.total_energy,"
			+ " p.speed_multiplier, p.package_generation_interval"
			+ " FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id"
			+ " ORDER BY r.id DESC LIMIT ? OFFSET ?";

	private static final String SELECT_RUN = "SELECT r.id, r.name, r.time_created, r.time_ended, r.duration_ms,"
			+ " r.expected_packages, r.generated_packages, r.estimated_throughput, r.real_throughput,"
			+ " r.estimated_time_per_package, r.real_time_per_package, r.packages_per_hour, r.total_energy,"
			+ " r.hourly_energy, r.minute_energy,"
			+ " p.simulation_days, p.simulation_hours, p.simulation_minutes, p.speed_multiplier,"
			+ " p.package_generation_interval, p.machine_power_multipliers"
			+ " FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id WHERE r.id = ?";

	// What Table 5.1 leaves to be computed when shown. The database adds up, so that the packages, up to
	// more than half a million, are not brought here. The primary key starts with run_id.
	private static final String SELECT_PACKAGE_TOTALS = "SELECT colour, COUNT(*), COUNT(completed_at_micros),"
			+ " SUM(completed_at_micros - created_at_micros) FROM run_package WHERE run_id = ? GROUP BY colour";

	private static final String SELECT_MACHINE_RESULTS = "SELECT machine_name, energy, overheating_counter,"
			+ " processed_steps FROM machine_result WHERE run_id = ?";

	/** The columns of the parameter vector that hold a machine's m. */
	private static final List<String> MULTIPLIER_COLUMNS = List.of("vector_sorting_line_01",
			"vector_conveyor_belt_01", "vector_vacuum_gripper_01", "vector_vacuum_gripper_02",
			"vector_multi_processing_01", "vector_high_bay_01");

	/** How many runs the comparison shows. */
	private static final int RECENT = 3;

	private static final ObjectMapper JSON = new ObjectMapper()
			.enable(DeserializationFeature.USE_BIG_DECIMAL_FOR_FLOATS);

	private final Database database;
	private final RunService runs;

	public RunReader(Database database, RunService runs) {
		this.database = database;
		this.runs = runs;
	}

	/**
	 * One page of all runs, newest first.
	 *
	 * @param page counted from 0
	 */
	public RunPage page(int page, int size) throws SQLException {
		try (Connection connection = database.connection()) {
			long total;
			try (PreparedStatement count = connection.prepareStatement(COUNT_RUNS);
					ResultSet result = count.executeQuery()) {
				result.next();
				total = result.getLong(1);
			}
			return new RunPage(total, page, size, select(connection, size, (long) page * size, this::summary));
		}
	}

	/** The three most recent runs at most, newest first. */
	public List<RecentRun> recent() throws SQLException {
		try (Connection connection = database.connection()) {
			return select(connection, RECENT, 0, this::recentRun);
		}
	}

	public Optional<RunDetails> find(long id) throws SQLException {
		try (Connection connection = database.connection();
				PreparedStatement query = connection.prepareStatement(SELECT_RUN)) {
			query.setLong(1, id);
			try (ResultSet row = query.executeQuery()) {
				return row.next() ? Optional.of(details(connection, row)) : Optional.empty();
			}
		}
	}

	@FunctionalInterface
	private interface RowReader<T> {

		T read(ResultSet row) throws SQLException;
	}

	private <T> List<T> select(Connection connection, int limit, long offset, RowReader<T> reader)
			throws SQLException {
		try (PreparedStatement query = connection.prepareStatement(SELECT_RUNS)) {
			query.setInt(1, limit);
			query.setLong(2, offset);
			try (ResultSet row = query.executeQuery()) {
				List<T> result = new ArrayList<>();
				while (row.next()) {
					result.add(reader.read(row));
				}
				return result;
			}
		}
	}

	private RunSummary summary(ResultSet row) throws SQLException {
		int adjusted = 0;
		for (String column : MULTIPLIER_COLUMNS) {
			if (row.getBigDecimal(column).compareTo(BigDecimal.ONE) != 0) {
				adjusted++;
			}
		}
		return new RunSummary(row.getLong("id"), row.getString("name"), state(row), instant(row, "time_created"),
				nullableLong(row, "duration_ms"), row.getInt("speed_multiplier"),
				row.getBigDecimal("package_generation_interval"), adjusted);
	}

	private RecentRun recentRun(ResultSet row) throws SQLException {
		Long expected = nullableLong(row, "expected_packages");
		Long generated = nullableLong(row, "generated_packages");
		Double difference = expected == null || generated == null || expected == 0 ? null
				: (generated - expected) * 100.0 / expected;
		return new RecentRun(row.getLong("id"), row.getString("name"), state(row), instant(row, "time_created"),
				nullableLong(row, "duration_ms"), nullableDouble(row, "real_throughput"),
				nullableDouble(row, "total_energy"), expected,
				generated == null ? null : Math.toIntExact(generated), difference);
	}

	private RunDetails details(Connection connection, ResultSet row) throws SQLException {
		RunParameters parameters = new RunParameters(row.getInt("simulation_days"), row.getInt("simulation_hours"),
				row.getInt("simulation_minutes"), row.getInt("speed_multiplier"),
				row.getBigDecimal("package_generation_interval"),
				multipliers(row.getString("machine_power_multipliers")));
		Instant ended = instant(row, "time_ended");
		// The results are stored in the transaction that stores the end: with an end, they are all there.
		AnalysedResults results = ended == null ? null : results(connection, row);
		return new RunDetails(row.getLong("id"), row.getString("name"), state(row), instant(row, "time_created"),
				ended, nullableLong(row, "duration_ms"), parameters, results);
	}

	private static AnalysedResults results(Connection connection, ResultSet run) throws SQLException {
		long id = run.getLong("id");
		int generated = run.getInt("generated_packages");
		double totalEnergy = run.getDouble("total_energy");

		Map<PackageColor, Integer> perColour = new EnumMap<>(PackageColor.class);
		for (PackageColor colour : PackageColor.values()) {
			perColour.put(colour, 0);
		}
		int completed = 0;
		long leadTimeMicros = 0;
		try (PreparedStatement query = connection.prepareStatement(SELECT_PACKAGE_TOTALS)) {
			query.setLong(1, id);
			try (ResultSet row = query.executeQuery()) {
				while (row.next()) {
					perColour.put(PackageColor.valueOf(row.getString(1)), row.getInt(2));
					completed += row.getInt(3);
					// 0 where the sum is null, as it is without a completed package.
					leadTimeMicros += row.getLong(4);
				}
			}
		}

		List<MachineAnalysis> machines = MachineAnalysis.of(machineResults(connection, id), totalEnergy, generated);
		return new AnalysedResults(
				run.getLong("expected_packages"),
				generated,
				completed,
				run.getLong("estimated_throughput"),
				run.getDouble("real_throughput"),
				run.getLong("estimated_time_per_package"),
				run.getDouble("real_time_per_package"),
				series(run.getString("packages_per_hour"), new TypeReference<List<Integer>>() {
				}),
				Collections.unmodifiableMap(perColour),
				// Worked out as the simulation does, from the whole microseconds.
				completed == 0 ? null : leadTimeMicros / 1e6 / completed,
				totalEnergy,
				generated == 0 ? 0 : totalEnergy / generated,
				series(run.getString("hourly_energy"), new TypeReference<List<Double>>() {
				}),
				series(run.getString("minute_energy"), new TypeReference<List<Double>>() {
				}),
				machines,
				MachineAnalysis.mostOverheated(machines));
	}

	private static Map<Machine, MachineAnalysis.Stored> machineResults(Connection connection, long runId)
			throws SQLException {
		Map<Machine, MachineAnalysis.Stored> results = new EnumMap<>(Machine.class);
		try (PreparedStatement query = connection.prepareStatement(SELECT_MACHINE_RESULTS)) {
			query.setLong(1, runId);
			try (ResultSet row = query.executeQuery()) {
				while (row.next()) {
					String name = row.getString("machine_name");
					Machine machine = Machine.byName(name)
							.orElseThrow(() -> new SQLException("Run " + runId + " has a result of no known machine"));
					results.put(machine, new MachineAnalysis.Stored(row.getDouble("energy"),
							row.getInt("overheating_counter"), row.getInt("processed_steps")));
				}
			}
		}
		if (results.size() != Machine.values().length) {
			throw new SQLException("Run " + runId + " lacks the result of a machine");
		}
		return results;
	}

	/** A series as it is stored, a JSON array. */
	private static <T> List<T> series(String stored, TypeReference<List<T>> type) throws SQLException {
		try {
			return List.copyOf(JSON.readValue(stored, type));
		}
		catch (IOException | IllegalArgumentException | NullPointerException e) {
			throw new SQLException("A stored series of a run cannot be read", e);
		}
	}

	/** Asked after the row has been read, as {@link RunService#stateOf} requires. */
	private RunState state(ResultSet row) throws SQLException {
		return runs.stateOf(row.getLong("id"), row.getObject("time_ended") != null);
	}

	/** The stored JSON object of multipliers, in process order. */
	private static Map<String, BigDecimal> multipliers(String stored) throws SQLException {
		try {
			JsonNode object = JSON.readTree(stored);
			Map<String, BigDecimal> result = new LinkedHashMap<>();
			for (Machine machine : Machine.values()) {
				// With one decimal, as the parameters have it: reading a tree drops a trailing zero.
				result.put(machine.machineName(),
						object.required(machine.machineName()).decimalValue().setScale(1, RoundingMode.UNNECESSARY));
			}
			return Collections.unmodifiableMap(result);
		}
		catch (IOException | IllegalArgumentException | ArithmeticException e) {
			throw new SQLException("The stored speed multipliers cannot be read", e);
		}
	}

	private static Instant instant(ResultSet row, String column) throws SQLException {
		OffsetDateTime time = row.getObject(column, OffsetDateTime.class);
		return time == null ? null : time.toInstant();
	}

	private static Long nullableLong(ResultSet row, String column) throws SQLException {
		long value = row.getLong(column);
		return row.wasNull() ? null : value;
	}

	private static Double nullableDouble(ResultSet row, String column) throws SQLException {
		double value = row.getDouble(column);
		return row.wasNull() ? null : value;
	}
}
