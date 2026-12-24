package com.SE.Vibe.Coding_Base.persistence;

import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Types;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * Fills a database with many ended runs far faster than simulating them. Each has
 * everything an ended run has: its parameters and vector, its results, six machine
 * results and a record of each of its packages, and these fit one another. The
 * values themselves are random and describe no real simulation; a run has only a
 * few packages, except the one that {@link #insertYear} adds.
 */
public final class SyntheticRuns {

	private static final int[] DURATIONS_MINUTES = { 60, 150, 600 };

	/** The longest duration a run may have: 365 days. */
	private static final int YEAR_MINUTES = 365 * 24 * 60;

	private static final long MICROS_PER_HOUR = 3_600_000_000L;

	private static final String INSERT_RUN =
			"INSERT INTO simulation_run (name, time_created, time_ended, duration_ms, param_generation_interval, "
					+ "param_sorting_line_01, param_conveyor_belt_01, param_vacuum_gripper_01, "
					+ "param_vacuum_gripper_02, param_multi_processing_01, param_high_bay_01, expected_packages, "
					+ "generated_packages, estimated_throughput, real_throughput, estimated_time_per_package, "
					+ "real_time_per_package, packages_per_hour, total_energy_wh, energy_per_hour_wh, "
					+ "energy_per_minute_wh) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

	private static final String INSERT_PARAMETERS =
			"INSERT INTO simulation_parameters (run_id, simulation_days, simulation_hours, simulation_minutes, "
					+ "speed_multiplier, package_generation_interval, machine_power_multipliers) "
					+ "VALUES (?, ?, ?, ?, ?, ?, ?)";

	private static final String INSERT_MACHINE_RESULT =
			"INSERT INTO machine_result (run_id, machine_name, energy_wh, overheating_counter, processed_steps) "
					+ "VALUES (?, ?, ?, ?, ?)";

	private static final String INSERT_PACKAGE =
			"INSERT INTO run_package (run_id, package_id, colour, created_micros, completed_micros) "
					+ "VALUES (?, ?, ?, ?, ?)";

	private static final ObjectMapper JSON = new ObjectMapper();

	private SyntheticRuns() {
	}

	/** What is chosen of a run; the rest follows from it. */
	private record Shape(int minutes, int speed, int packages) {
	}

	/** The statements of one transaction, with their batches. */
	private record Statements(PreparedStatement run, PreparedStatement parameters, PreparedStatement machine,
			PreparedStatement packages) {

		void executeBatches() throws SQLException {
			parameters.executeBatch();
			machine.executeBatch();
			packages.executeBatch();
		}
	}

	private interface Work {
		void run(Statements statements) throws SQLException;
	}

	/**
	 * Adds runs, all in one transaction. The schema must exist already.
	 *
	 * @param seed the same seed gives the same runs
	 */
	public static void insert(Connection connection, int count, long seed) throws SQLException {
		Random random = new Random(seed);
		inOneTransaction(connection, statements -> {
			for (int i = 0; i < count; i++) {
				Shape shape = new Shape(DURATIONS_MINUTES[random.nextInt(DURATIONS_MINUTES.length)],
						1 + random.nextInt(500), 1 + random.nextInt(5));
				insert(random, statements, shape);
				if (i % 1_000 == 999) {
					statements.executeBatches();
				}
			}
		});
	}

	/**
	 * Adds the largest run there can be: 365 days with one package for each of their
	 * 525,600 minutes, and the series of that duration in full.
	 */
	public static void insertYear(Connection connection, long seed) throws SQLException {
		inOneTransaction(connection,
				statements -> insert(new Random(seed), statements, new Shape(YEAR_MINUTES, 500, YEAR_MINUTES)));
	}

	private static void inOneTransaction(Connection connection, Work work) throws SQLException {
		boolean autoCommit = connection.getAutoCommit();
		connection.setAutoCommit(false);
		try (PreparedStatement run = connection.prepareStatement(INSERT_RUN, Statement.RETURN_GENERATED_KEYS);
				PreparedStatement parameters = connection.prepareStatement(INSERT_PARAMETERS);
				PreparedStatement machine = connection.prepareStatement(INSERT_MACHINE_RESULT);
				PreparedStatement packages = connection.prepareStatement(INSERT_PACKAGE)) {
			Statements statements = new Statements(run, parameters, machine, packages);
			work.run(statements);
			statements.executeBatches();
			connection.commit();
		} catch (SQLException | RuntimeException failure) {
			connection.rollback();
			throw failure;
		} finally {
			connection.setAutoCommit(autoCommit);
		}
	}

	private static void insert(Random random, Statements statements, Shape shape) throws SQLException {
		PreparedStatement run = statements.run();
		PreparedStatement parameters = statements.parameters();
		PreparedStatement machine = statements.machine();
		PreparedStatement packages = statements.packages();
		int minutes = shape.minutes();
		int speed = shape.speed();
		BigDecimal interval = BigDecimal.valueOf(10 + random.nextInt(41), 1);
		Map<String, BigDecimal> multipliers = new LinkedHashMap<>();
		for (Machine each : Machine.values()) {
			multipliers.put(each.machineName(), BigDecimal.valueOf(5 + random.nextInt(16), 1));
		}
		List<BigDecimal> vector = new RunParameters(0, minutes / 60, minutes % 60, speed, interval, multipliers)
				.vector();

		// T ÷ g, rounded up.
		long expected = (long) Math.ceil(minutes / interval.doubleValue());
		int generated = shape.packages();
		int hours = (minutes + 59) / 60;
		double[] machineEnergy = new double[Machine.values().length];
		double total = 0;
		for (int i = 0; i < machineEnergy.length; i++) {
			machineEnergy[i] = 10 + random.nextDouble() * 100;
			total += machineEnergy[i];
		}
		// A package a minute, all but the latest completed after five.
		List<Integer> packagesPerHour = new ArrayList<>();
		for (int first = 0; first < generated; first += (int) (MICROS_PER_HOUR / 60_000_000L)) {
			packagesPerHour.add(Math.min(60, generated - first));
		}
		List<Double> energyPerHour = Collections.nCopies(hours, total / hours);
		List<Double> energyPerMinute = Collections.nCopies(Math.min(minutes, 300), total / minutes);

		OffsetDateTime ended = OffsetDateTime.of(2026, 1, 1, 0, 0, 0, 0, ZoneOffset.UTC)
				.plusMinutes(random.nextInt(300_000));
		long durationMillis = minutes * 60_000L / speed;
		int column = 1;
		run.setString(column++, "Synthetic run");
		run.setObject(column++, ended.minusNanos(durationMillis * 1_000_000));
		run.setObject(column++, ended);
		run.setLong(column++, durationMillis);
		for (BigDecimal value : vector) {
			run.setBigDecimal(column++, value);
		}
		run.setLong(column++, expected);
		run.setLong(column++, generated);
		run.setLong(column++, expected * 60 / minutes);
		run.setDouble(column++, generated * 60.0 / minutes);
		run.setLong(column++, minutes / expected);
		run.setDouble(column++, (double) minutes / generated);
		run.setString(column++, text(packagesPerHour));
		run.setDouble(column++, total);
		run.setString(column++, text(energyPerHour));
		run.setString(column, text(energyPerMinute));
		run.executeUpdate();
		long id;
		try (ResultSet keys = run.getGeneratedKeys()) {
			keys.next();
			id = keys.getLong(1);
		}

		parameters.setLong(1, id);
		parameters.setInt(2, 0);
		parameters.setInt(3, minutes / 60);
		parameters.setInt(4, minutes % 60);
		parameters.setInt(5, speed);
		parameters.setBigDecimal(6, interval);
		parameters.setString(7, text(multipliers));
		parameters.addBatch();

		for (Machine each : Machine.values()) {
			machine.setLong(1, id);
			machine.setString(2, each.machineName());
			machine.setDouble(3, machineEnergy[each.ordinal()]);
			machine.setInt(4, 0);
			machine.setLong(5, generated);
			machine.addBatch();
		}

		List<PackageColor> colours = new ArrayList<>(List.of(PackageColor.values()));
		for (int number = 1; number <= generated; number++) {
			long created = (number - 1) * 60_000_000L;
			packages.setLong(1, id);
			packages.setInt(2, number);
			packages.setString(3, colours.get(random.nextInt(colours.size())).name());
			packages.setLong(4, created);
			if (number < generated) {
				packages.setLong(5, created + 300_000_000L);
			} else {
				packages.setNull(5, Types.BIGINT);
			}
			packages.addBatch();
			// Sent in parts, as one run can have more of them than should wait in memory.
			if (number % 10_000 == 0) {
				statements.executeBatches();
			}
		}
	}

	private static String text(Object value) {
		try {
			return JSON.writeValueAsString(value);
		} catch (JsonProcessingException failure) {
			throw new IllegalStateException(failure);
		}
	}
}
