package com.SE.Vibe.Coding_Base.fixtures;

import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.StringJoiner;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * Many stored runs at once, for the tests of how long FT-DT takes with them (PER-4, PER-5). Each is a
 * complete ended run: its row with every result, its parameters, the six machine results and one record
 * per generated package. Their parameters are spread over all allowed values, so that the nearest runs of
 * a candidate are as scattered as among real ones. The figures are made up and agree with each other, but
 * no simulation gave them.
 *
 * <p>It writes the rows itself, in batches and one transaction: storing 20,000 runs one by one, each
 * forced to disk, would take far longer than what is to be tested.
 */
public final class SyntheticRunFixture {

	private static final String INSERT_RUN = "INSERT INTO simulation_run (time_created, time_ended, duration_ms,"
			+ " vector_g, vector_sorting_line_01, vector_conveyor_belt_01, vector_vacuum_gripper_01,"
			+ " vector_vacuum_gripper_02, vector_multi_processing_01, vector_high_bay_01, expected_packages,"
			+ " generated_packages, estimated_throughput, real_throughput, estimated_time_per_package,"
			+ " real_time_per_package, packages_per_hour, total_energy, hourly_energy, minute_energy)"
			+ " VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

	private static final String NAME_RUN = "UPDATE simulation_run SET name = ? WHERE id = ?";

	private static final String INSERT_PARAMETERS = "INSERT INTO simulation_parameters (run_id, simulation_days,"
			+ " simulation_hours, simulation_minutes, speed_multiplier, package_generation_interval,"
			+ " machine_power_multipliers) VALUES (?, ?, ?, ?, ?, ?, ?)";

	private static final String INSERT_MACHINE_RESULT = "INSERT INTO machine_result (run_id, machine_name, energy,"
			+ " overheating_counter, processed_steps) VALUES (?, ?, ?, ?, ?)";

	private static final String INSERT_PACKAGE = "INSERT INTO run_package (run_id, package_id, colour,"
			+ " created_at_micros, completed_at_micros) VALUES (?, ?, ?, ?, ?)";

	/** When the first of the runs started; each following one a minute later. */
	private static final Instant FIRST_START = Instant.parse("2026-01-01T00:00:00Z");

	/** The runs are short, so that their packages stay few: at most this many simulated minutes. */
	private static final int MAX_MINUTES = 20;

	/** How many runs go to the database at once. */
	private static final int BATCH = 1_000;

	/** The places of the parameter vector after g, in the order of its columns (SRS OPT-3 step 2). */
	private static final List<Machine> VECTOR_ORDER = List.of(Machine.SORTING_LINE_01, Machine.CONVEYOR_BELT_01,
			Machine.VACUUM_GRIPPER_01, Machine.VACUUM_GRIPPER_02, Machine.MULTI_PROCESSING_01, Machine.HIGH_BAY_01);

	private SyntheticRunFixture() {
	}

	/** One run to be written; tenths for g and the multipliers. */
	private record Run(int minutes, int speed, int g, int[] multipliers, int generated, double[] energies) {

		long expected() {
			return (minutes * 10L + g - 1) / g;
		}

		double totalEnergy() {
			double sum = 0;
			for (double energy : energies) {
				sum += energy;
			}
			return sum;
		}
	}

	/**
	 * Adds this many runs. The same seed gives the same runs.
	 *
	 * @return their IDs, in the order they were written
	 */
	public static List<Long> insert(Database database, int count, long seed) throws SQLException {
		Random random = new Random(seed);
		List<Long> ids = new ArrayList<>(count);
		try (Connection connection = database.connection()) {
			connection.setAutoCommit(false);
			try (PreparedStatement runs = connection.prepareStatement(INSERT_RUN, Statement.RETURN_GENERATED_KEYS);
					PreparedStatement names = connection.prepareStatement(NAME_RUN);
					PreparedStatement parameters = connection.prepareStatement(INSERT_PARAMETERS);
					PreparedStatement machines = connection.prepareStatement(INSERT_MACHINE_RESULT);
					PreparedStatement packages = connection.prepareStatement(INSERT_PACKAGE)) {
				while (ids.size() < count) {
					List<Run> batch = new ArrayList<>();
					for (int i = 0; i < Math.min(BATCH, count - ids.size()); i++) {
						Run run = random(random);
						batch.add(run);
						addRun(runs, run, FIRST_START.plusSeconds(60L * (ids.size() + i)));
					}
					runs.executeBatch();
					List<Long> added = new ArrayList<>();
					try (ResultSet keys = runs.getGeneratedKeys()) {
						while (keys.next()) {
							added.add(keys.getLong(1));
						}
					}
					if (added.size() != batch.size()) {
						throw new SQLException("The database gave " + added.size() + " IDs for " + batch.size()
								+ " runs");
					}
					for (int i = 0; i < batch.size(); i++) {
						addRest(names, parameters, machines, packages, added.get(i), batch.get(i), random);
					}
					names.executeBatch();
					parameters.executeBatch();
					machines.executeBatch();
					packages.executeBatch();
					ids.addAll(added);
				}
				connection.commit();
			}
			catch (SQLException | RuntimeException e) {
				connection.rollback();
				throw e;
			}
			finally {
				connection.setAutoCommit(true);
			}
		}
		return ids;
	}

	private static Run random(Random random) {
		int minutes = 5 + random.nextInt(MAX_MINUTES - 4);
		int g = 10 + random.nextInt(41);
		int[] multipliers = new int[Machine.values().length];
		double[] energies = new double[multipliers.length];
		for (int i = 0; i < multipliers.length; i++) {
			multipliers[i] = 5 + random.nextInt(16);
			energies[i] = minutes * multipliers[i] / 10.0 * (0.3 + random.nextDouble());
		}
		long expected = (minutes * 10L + g - 1) / g;
		int generated = 1 + random.nextInt((int) expected);
		return new Run(minutes, 1 + random.nextInt(500), g, multipliers, generated, energies);
	}

	private static void addRun(PreparedStatement insert, Run run, Instant start) throws SQLException {
		long millis = run.minutes() * 60_000L / run.speed();
		int column = 1;
		insert.setObject(column++, start.atOffset(ZoneOffset.UTC));
		insert.setObject(column++, start.plusMillis(millis).atOffset(ZoneOffset.UTC));
		insert.setLong(column++, millis);
		insert.setBigDecimal(column++, tenths(run.g()));
		for (Machine machine : VECTOR_ORDER) {
			insert.setBigDecimal(column++, tenths(run.multipliers()[machine.ordinal()]));
		}
		insert.setLong(column++, run.expected());
		insert.setInt(column++, run.generated());
		insert.setLong(column++, 600 / run.g());
		insert.setDouble(column++, run.generated() * 60.0 / run.minutes());
		insert.setLong(column++, run.g() / 10);
		insert.setDouble(column++, (double) run.minutes() / run.generated());
		insert.setString(column++, "[" + run.generated() + "]");
		insert.setDouble(column++, run.totalEnergy());
		insert.setString(column++, "[" + run.totalEnergy() + "]");
		StringJoiner minutes = new StringJoiner(",", "[", "]");
		for (int i = 0; i < run.minutes(); i++) {
			minutes.add(Double.toString(run.totalEnergy() / run.minutes()));
		}
		insert.setString(column, minutes.toString());
		insert.addBatch();
	}

	private static void addRest(PreparedStatement names, PreparedStatement parameters, PreparedStatement machines,
			PreparedStatement packages, long id, Run run, Random random) throws SQLException {
		names.setString(1, "Run " + id);
		names.setLong(2, id);
		names.addBatch();

		parameters.setLong(1, id);
		parameters.setInt(2, 0);
		parameters.setInt(3, 0);
		parameters.setInt(4, run.minutes());
		parameters.setInt(5, run.speed());
		parameters.setBigDecimal(6, tenths(run.g()));
		StringJoiner multipliers = new StringJoiner(",", "{", "}");
		for (Machine machine : Machine.values()) {
			multipliers.add('"' + machine.machineName() + "\":" + tenths(run.multipliers()[machine.ordinal()]));
		}
		parameters.setString(7, multipliers.toString());
		parameters.addBatch();

		for (Machine machine : Machine.values()) {
			machines.setLong(1, id);
			machines.setString(2, machine.machineName());
			machines.setDouble(3, run.energies()[machine.ordinal()]);
			machines.setInt(4, random.nextInt(3));
			machines.setInt(5, run.generated());
			machines.addBatch();
		}

		for (int i = 0; i < run.generated(); i++) {
			long created = i * run.g() * 6_000_000L;
			packages.setLong(1, id);
			packages.setInt(2, i);
			packages.setString(3, PackageColor.values()[random.nextInt(PackageColor.values().length)].name());
			packages.setLong(4, created);
			// The last one is still on its way at the end.
			packages.setObject(5, i == run.generated() - 1 ? null : created + 170_000_000L);
			packages.addBatch();
		}
	}

	private static BigDecimal tenths(int value) {
		return BigDecimal.valueOf(value, 1);
	}
}
