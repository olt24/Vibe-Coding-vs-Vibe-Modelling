package com.SE.Vibe.Coding_Base.analysis;

import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageColor;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunService;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.stereotype.Component;

/**
 * Reads stored runs for analysis. Every request takes a fixed number of queries, however many runs it
 * returns. It only reads.
 */
@Component
public class RunReader {

	/** How many runs the comparison shows (SRS ANA-2). */
	static final int RECENT_RUNS = 3;

	/**
	 * A run with its speed; the machine multipliers are the columns of the parameter vector. Newest first
	 * is by ID, which the database gives in the order of creation (SRS DAT-2).
	 */
	private static final String SELECT_NEWEST = "SELECT r.id, r.name, r.time_created, r.time_ended, "
			+ "r.duration_ms, r.package_generation_interval, r.m_sorting_line_01, r.m_conveyor_belt_01, "
			+ "r.m_vacuum_gripper_01, r.m_vacuum_gripper_02, r.m_multi_processing_01, r.m_high_bay_01, "
			+ "r.expected_packages, r.generated_packages, r.real_throughput, r.total_energy_wh, "
			+ "p.speed_multiplier FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id "
			+ "ORDER BY r.id DESC LIMIT ? OFFSET ?";

	private static final List<String> MULTIPLIER_COLUMNS = List.of("m_sorting_line_01", "m_conveyor_belt_01",
			"m_vacuum_gripper_01", "m_vacuum_gripper_02", "m_multi_processing_01", "m_high_bay_01");

	private static final String COUNT = "SELECT COUNT(*) FROM simulation_run";

	private static final String SELECT_ONE = "SELECT r.name, r.time_created, r.time_ended, r.duration_ms, "
			+ "p.simulation_days, p.simulation_hours, p.simulation_minutes, p.speed_multiplier, "
			+ "p.package_generation_interval, p.machine_power_multipliers, r.expected_packages, "
			+ "r.generated_packages, r.estimated_throughput, r.real_throughput, r.estimated_time_per_package, "
			+ "r.real_time_per_package, r.packages_per_hour, r.total_energy_wh, r.energy_per_hour_wh, "
			+ "r.energy_per_minute_wh "
			+ "FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id WHERE r.id = ?";

	private static final String SELECT_MACHINE_RESULTS = "SELECT machine_name, energy_wh, overheating_counter, "
			+ "processed_steps FROM machine_result WHERE run_id = ?";

	/**
	 * One row for each colour that has packages, whatever their number: how many, how many of them were
	 * completed, and the sum of the lead times of those.
	 */
	private static final String SUM_PACKAGES = "SELECT colour, COUNT(*), COUNT(completed_at_micros), "
			+ "SUM(completed_at_micros - created_at_micros) FROM run_package WHERE run_id = ? GROUP BY colour";

	private static final double MICROS_PER_SECOND = 1_000_000;

	/** What the package records of a run add up to. */
	private record PackageSums(Map<PackageColor, Integer> perColour, int completed, long leadTimeMicros) {
	}

	/** Keeps the decimals as they were written, so that 1.0 stays 1.0. */
	private static final ObjectMapper JSON = new ObjectMapper()
			.enable(DeserializationFeature.USE_BIG_DECIMAL_FOR_FLOATS);

	private static final ObjectMapper SERIES = new ObjectMapper();

	/** What is made of one row of {@link #SELECT_NEWEST}. */
	@FunctionalInterface
	private interface RowReader<T> {

		T read(ResultSet row) throws SQLException;
	}

	private final Database database;
	private final RunService runs;

	public RunReader(Database database, RunService runs) {
		this.database = database;
		this.runs = runs;
	}

	/** The runs of one page, newest first; an empty list beyond the last page. */
	public RunPage page(int page, int size) throws SQLException {
		try (Connection connection = database.getConnection()) {
			List<RunSummary> summaries = newest(connection, size, (long) page * size, this::summary);
			return new RunPage(count(connection), page, size, summaries);
		}
	}

	/** The runs created last, newest first, at most {@link #RECENT_RUNS}. */
	public List<RecentRun> recent() throws SQLException {
		try (Connection connection = database.getConnection()) {
			return newest(connection, RECENT_RUNS, 0, this::recentRun);
		}
	}

	/** The run with this ID, if one is stored. */
	public Optional<RunDetails> find(long id) throws SQLException {
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection.prepareStatement(SELECT_ONE)) {
			statement.setLong(1, id);
			try (ResultSet row = statement.executeQuery()) {
				if (!row.next()) {
					return Optional.empty();
				}
				Instant ended = instant(row, "time_ended");
				RunParameters.View parameters = new RunParameters.View(row.getInt("simulation_days"),
						row.getInt("simulation_hours"), row.getInt("simulation_minutes"),
						row.getInt("speed_multiplier"), row.getBigDecimal("package_generation_interval"),
						multipliers(row.getString("machine_power_multipliers")));
				return Optional.of(new RunDetails(id, row.getString("name"), state(id, ended),
						instant(row, "time_created"), ended, row.getObject("duration_ms", Long.class), parameters,
						// All of them are written in one transaction with the end.
						ended == null ? null : results(connection, id, row)));
			}
		}
	}

	/** The results of an ended run, from its row, its machine results and its package records. */
	private static StoredResults results(Connection connection, long id, ResultSet run) throws SQLException {
		int generated = run.getInt("generated_packages");
		double totalWh = run.getDouble("total_energy_wh");
		PackageSums packages = packages(connection, id);
		List<MachineFigures> machines = machines(connection, id, totalWh, generated);
		Double averageLeadTime = packages.completed() == 0 ? null
				: (double) packages.leadTimeMicros() / packages.completed() / MICROS_PER_SECOND;
		return new StoredResults(run.getLong("expected_packages"), generated, packages.completed(),
				run.getLong("estimated_throughput"), run.getDouble("real_throughput"),
				run.getLong("estimated_time_per_package"), run.getDouble("real_time_per_package"),
				series(run.getString("packages_per_hour"), new TypeReference<List<Integer>>() {
				}), packages.perColour(), averageLeadTime, totalWh, generated == 0 ? 0 : totalWh / generated,
				series(run.getString("energy_per_hour_wh"), new TypeReference<List<Double>>() {
				}), series(run.getString("energy_per_minute_wh"), new TypeReference<List<Double>>() {
				}), machines, StoredResults.mostOverheated(machines));
	}

	private static PackageSums packages(Connection connection, long id) throws SQLException {
		Map<PackageColor, Integer> perColour = new EnumMap<>(PackageColor.class);
		for (PackageColor colour : PackageColor.values()) {
			perColour.put(colour, 0);
		}
		int completed = 0;
		long leadTime = 0;
		try (PreparedStatement statement = connection.prepareStatement(SUM_PACKAGES)) {
			statement.setLong(1, id);
			try (ResultSet row = statement.executeQuery()) {
				while (row.next()) {
					perColour.put(PackageColor.valueOf(row.getString(1)), row.getInt(2));
					completed += row.getInt(3);
					// Null, read as 0, if none of the colour was completed.
					leadTime += row.getLong(4);
				}
			}
		}
		return new PackageSums(perColour, completed, leadTime);
	}

	/** The six machines in process order. */
	private static List<MachineFigures> machines(Connection connection, long id, double totalWh, int generated)
			throws SQLException {
		Map<Machine, MachineFigures> found = new EnumMap<>(Machine.class);
		try (PreparedStatement statement = connection.prepareStatement(SELECT_MACHINE_RESULTS)) {
			statement.setLong(1, id);
			try (ResultSet row = statement.executeQuery()) {
				while (row.next()) {
					String name = row.getString("machine_name");
					found.put(Machine.byName(name).orElseThrow(), MachineFigures.of(name, row.getDouble("energy_wh"),
							totalWh, generated, row.getInt("overheating_counter"), row.getInt("processed_steps")));
				}
			}
		}
		return List.copyOf(found.values());
	}

	private static <T> T series(String json, TypeReference<T> type) throws SQLException {
		try {
			return SERIES.readValue(json, type);
		}
		catch (JsonProcessingException ex) {
			throw new SQLException("A stored series of a run is not readable", ex);
		}
	}

	private static <T> List<T> newest(Connection connection, int limit, long offset, RowReader<T> reader)
			throws SQLException {
		try (PreparedStatement statement = connection.prepareStatement(SELECT_NEWEST)) {
			statement.setInt(1, limit);
			statement.setLong(2, offset);
			try (ResultSet rows = statement.executeQuery()) {
				List<T> found = new ArrayList<>();
				while (rows.next()) {
					found.add(reader.read(rows));
				}
				return found;
			}
		}
	}

	private static long count(Connection connection) throws SQLException {
		try (PreparedStatement statement = connection.prepareStatement(COUNT);
				ResultSet row = statement.executeQuery()) {
			row.next();
			return row.getLong(1);
		}
	}

	private RunSummary summary(ResultSet row) throws SQLException {
		long id = row.getLong("id");
		int changed = 0;
		for (String column : MULTIPLIER_COLUMNS) {
			if (row.getBigDecimal(column).compareTo(BigDecimal.ONE) != 0) {
				changed++;
			}
		}
		return new RunSummary(id, row.getString("name"), state(id, instant(row, "time_ended")),
				instant(row, "time_created"), row.getObject("duration_ms", Long.class), row.getInt("speed_multiplier"),
				row.getBigDecimal("package_generation_interval"), changed);
	}

	private RecentRun recentRun(ResultSet row) throws SQLException {
		RunSummary summary = summary(row);
		// All of these are written together with the end of the run.
		Long expected = row.getObject("expected_packages", Long.class);
		Integer generated = row.getObject("generated_packages", Integer.class);
		// Expected is at least 1: it is T ÷ g rounded up.
		Double difference = expected == null || generated == null ? null : (generated - expected) * 100.0 / expected;
		return new RecentRun(summary.id(), summary.name(), summary.status(), summary.timeStarted(),
				summary.durationMillis(), summary.speedMultiplier(), summary.packageGenerationInterval(),
				summary.changedMachines(), row.getObject("real_throughput", Double.class),
				row.getObject("total_energy_wh", Double.class), expected, generated, difference);
	}

	/** Asked after the row has been read, so that a run whose row can be seen is already known. */
	private RunState state(long id, Instant ended) {
		if (ended != null) {
			return RunState.ENDED;
		}
		return runs.startedHere(id) ? RunState.RUNNING : RunState.INTERRUPTED;
	}

	private static Instant instant(ResultSet row, String column) throws SQLException {
		OffsetDateTime time = row.getObject(column, OffsetDateTime.class);
		return time == null ? null : time.toInstant();
	}

	private static LinkedHashMap<String, BigDecimal> multipliers(String json) throws SQLException {
		try {
			return JSON.readValue(json, new TypeReference<LinkedHashMap<String, BigDecimal>>() {
			});
		}
		catch (JsonProcessingException ex) {
			throw new SQLException("The stored multipliers of a run are not readable", ex);
		}
	}
}
