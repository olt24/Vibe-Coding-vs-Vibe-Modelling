package com.SE.Vibe.Coding_Base.optimization;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.stream.Collectors;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageColor;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * Fills a database with many ended runs for tests of performance (PER-4, and PER-5 in a later step).
 * Each run is complete: parameters, all stored results and series, six machine results and a record of
 * each generated package, and its numbers agree with each other. The values are random, from the seed;
 * no model of the line made them. Everything is written in one transaction.
 *
 * <p>It writes the tables itself, because the run store puts every run on disk on its own, which would
 * take minutes for thousands of runs. {@link #insertYearLongRun} adds the largest run there can be. The
 * browser tests use this class too.
 */
public final class SyntheticRuns {

	/** The most packages a synthetic run has; it has at least one. */
	public static final int MOST_PACKAGES = 40;

	private static final int BATCH = 1_000;

	private static final String INSERT_RUN = "INSERT INTO simulation_run (name, time_created, time_ended, "
			+ "duration_ms, package_generation_interval, m_sorting_line_01, m_conveyor_belt_01, "
			+ "m_vacuum_gripper_01, m_vacuum_gripper_02, m_multi_processing_01, m_high_bay_01, expected_packages, "
			+ "generated_packages, estimated_throughput, real_throughput, estimated_time_per_package, "
			+ "real_time_per_package, packages_per_hour, total_energy_wh, energy_per_hour_wh, "
			+ "energy_per_minute_wh) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

	private static final String NAME_RUN = "UPDATE simulation_run SET name = ? WHERE id = ?";

	private static final String INSERT_PARAMETERS = "INSERT INTO simulation_parameters (run_id, simulation_days, "
			+ "simulation_hours, simulation_minutes, speed_multiplier, package_generation_interval, "
			+ "machine_power_multipliers) VALUES (?, ?, ?, ?, ?, ?, ?)";

	private static final String INSERT_MACHINE_RESULT = "INSERT INTO machine_result (run_id, machine_name, "
			+ "energy_wh, overheating_counter, processed_steps) VALUES (?, ?, ?, ?, ?)";

	private static final String INSERT_PACKAGE = "INSERT INTO run_package (run_id, package_id, colour, "
			+ "created_at_micros, completed_at_micros) VALUES (?, ?, ?, ?, ?)";

	private static final long MICROS_PER_MINUTE = 60_000_000L;

	/** 365 days in minutes, the longest T. With g = 1.0 it is also the most packages a run can have. */
	public static final int YEAR_MINUTES = 365 * 24 * 60;

	/** The packages of the year-long run that are still on their way when it ends. */
	public static final int YEAR_UNCOMPLETED = 3;

	/** The database makes the records itself: sending half a million of them would take far longer. */
	private static final String INSERT_YEAR_OF_PACKAGES = "INSERT INTO run_package (run_id, package_id, colour, "
			+ "created_at_micros, completed_at_micros) SELECT CAST(? AS BIGINT), X, "
			+ "CASEWHEN(MOD(X, 3) = 0, 'RED', CASEWHEN(MOD(X, 3) = 1, 'BLUE', 'WHITE')), "
			+ "X * 60000000, CASEWHEN(X < ?, X * 60000000 + 180000000, NULL) FROM SYSTEM_RANGE(0, ?)";

	private SyntheticRuns() {
	}

	/** Adds the given number of ended runs; the same seed adds the same ones. */
	public static void insert(Database database, int count, long seed) throws SQLException {
		Random random = new Random(seed);
		try (Connection connection = database.getConnection()) {
			connection.setAutoCommit(false);
			try (PreparedStatement run = connection.prepareStatement(INSERT_RUN, Statement.RETURN_GENERATED_KEYS);
					PreparedStatement name = connection.prepareStatement(NAME_RUN);
					PreparedStatement parameters = connection.prepareStatement(INSERT_PARAMETERS);
					PreparedStatement machine = connection.prepareStatement(INSERT_MACHINE_RESULT);
					PreparedStatement parcel = connection.prepareStatement(INSERT_PACKAGE)) {
				List<PreparedStatement> children = List.of(name, parameters, machine, parcel);
				for (int i = 1; i <= count; i++) {
					insertOne(random, run, name, parameters, machine, parcel);
					if (i % BATCH == 0 || i == count) {
						for (PreparedStatement statement : children) {
							statement.executeBatch();
						}
					}
				}
				connection.commit();
			}
			finally {
				// Whatever was not committed is dropped, and the connection goes back as it came.
				connection.rollback();
				connection.setAutoCommit(true);
			}
		}
	}

	/**
	 * Adds one ended run of 365 days with g = 1.0 and a package for every minute, 525,600 of them, each
	 * colour a third. Its series are as long as they can be: 8,760 hours and 300 minutes.
	 *
	 * @return the run's ID
	 */
	public static long insertYearLongRun(Database database) throws SQLException {
		double perMinute = 10.5;
		double total = perMinute * YEAR_MINUTES;
		Instant created = Instant.parse("2026-12-31T00:00:00Z");
		try (Connection connection = database.getConnection()) {
			connection.setAutoCommit(false);
			try (PreparedStatement run = connection.prepareStatement(INSERT_RUN, Statement.RETURN_GENERATED_KEYS);
					PreparedStatement name = connection.prepareStatement(NAME_RUN);
					PreparedStatement parameters = connection.prepareStatement(INSERT_PARAMETERS);
					PreparedStatement machine = connection.prepareStatement(INSERT_MACHINE_RESULT);
					PreparedStatement packages = connection.prepareStatement(INSERT_YEAR_OF_PACKAGES)) {
				long durationMillis = YEAR_MINUTES * 60_000L / 500;
				run.setString(1, "Run");
				run.setObject(2, OffsetDateTime.ofInstant(created, ZoneOffset.UTC));
				run.setObject(3, OffsetDateTime.ofInstant(created.plusMillis(durationMillis), ZoneOffset.UTC));
				run.setLong(4, durationMillis);
				for (int column = 5; column <= 11; column++) {
					run.setBigDecimal(column, decimal(10));
				}
				run.setLong(12, YEAR_MINUTES);
				run.setInt(13, YEAR_MINUTES);
				run.setLong(14, 60);
				run.setDouble(15, 60);
				run.setLong(16, 1);
				run.setDouble(17, 1);
				run.setString(18, array(Collections.nCopies(YEAR_MINUTES / 60, 60)));
				run.setDouble(19, total);
				run.setString(20, array(Collections.nCopies(YEAR_MINUTES / 60, 60 * perMinute)));
				run.setString(21, array(Collections.nCopies(300, perMinute)));
				run.executeUpdate();
				long id;
				try (ResultSet keys = run.getGeneratedKeys()) {
					keys.next();
					id = keys.getLong(1);
				}
				name.setString(1, "Run " + id);
				name.setLong(2, id);
				name.executeUpdate();

				parameters.setLong(1, id);
				parameters.setInt(2, 365);
				parameters.setInt(3, 0);
				parameters.setInt(4, 0);
				parameters.setInt(5, 500);
				parameters.setBigDecimal(6, decimal(10));
				parameters.setString(7, Arrays.stream(Machine.values())
						.map(one -> "\"" + one.machineName() + "\":1.0")
						.collect(Collectors.joining(",", "{", "}")));
				parameters.executeUpdate();

				for (Machine one : Machine.values()) {
					machine.setLong(1, id);
					machine.setString(2, one.machineName());
					machine.setDouble(3, total / Machine.values().length);
					machine.setInt(4, 1_000);
					machine.setInt(5, YEAR_MINUTES);
					machine.executeUpdate();
				}

				packages.setLong(1, id);
				packages.setInt(2, YEAR_MINUTES - YEAR_UNCOMPLETED);
				packages.setInt(3, YEAR_MINUTES - 1);
				packages.executeUpdate();
				connection.commit();
				return id;
			}
			finally {
				connection.rollback();
				connection.setAutoCommit(true);
			}
		}
	}

	private static void insertOne(Random random, PreparedStatement run, PreparedStatement name,
			PreparedStatement parameters, PreparedStatement machine, PreparedStatement parcel) throws SQLException {
		int minutes = 60 + random.nextInt(541);
		int speed = 1 + random.nextInt(500);
		int interval = 10 + random.nextInt(41);
		Map<Machine, Integer> multipliers = new LinkedHashMap<>();
		for (Machine one : Machine.values()) {
			multipliers.put(one, 5 + random.nextInt(16));
		}

		long expected = (10L * minutes + interval - 1) / interval;
		int generated = (int) Math.min(expected, 1 + random.nextInt(MOST_PACKAGES));
		// Package i is created at i × g; the last two are still on their way.
		long intervalMicros = interval * MICROS_PER_MINUTE / 10;
		List<Integer> packagesPerHour = new ArrayList<>();
		for (int i = 0; i < generated; i++) {
			int hour = (int) (i * intervalMicros / (60 * MICROS_PER_MINUTE));
			while (packagesPerHour.size() <= hour) {
				packagesPerHour.add(0);
			}
			packagesPerHour.set(hour, packagesPerHour.get(hour) + 1);
		}

		Map<Machine, Double> energies = new LinkedHashMap<>();
		double total = 0;
		for (Machine one : Machine.values()) {
			double energy = minutes * (0.4 + random.nextDouble() * 1.6);
			energies.put(one, energy);
			total += energy;
		}
		double perMinute = total / minutes;
		List<Double> energyPerHour = new ArrayList<>();
		for (int from = 0; from < minutes; from += 60) {
			energyPerHour.add(perMinute * Math.min(60, minutes - from));
		}
		List<Double> energyPerMinute = Collections.nCopies(Math.min(300, minutes), perMinute);

		Instant created = Instant.parse("2026-01-01T00:00:00Z").plusSeconds(random.nextInt(25_000_000));
		long durationMillis = minutes * 60_000L / speed;

		run.setString(1, "Run");
		run.setObject(2, OffsetDateTime.ofInstant(created, ZoneOffset.UTC));
		run.setObject(3, OffsetDateTime.ofInstant(created.plusMillis(durationMillis), ZoneOffset.UTC));
		run.setLong(4, durationMillis);
		run.setBigDecimal(5, decimal(interval));
		int column = 6;
		for (Machine one : RunParameters.VECTOR_ORDER) {
			run.setBigDecimal(column++, decimal(multipliers.get(one)));
		}
		run.setLong(12, expected);
		run.setInt(13, generated);
		run.setLong(14, expected * 60 / minutes);
		run.setDouble(15, generated * 60.0 / minutes);
		run.setLong(16, minutes / expected);
		run.setDouble(17, (double) minutes / generated);
		run.setString(18, array(packagesPerHour));
		run.setDouble(19, total);
		run.setString(20, array(energyPerHour));
		run.setString(21, array(energyPerMinute));
		run.executeUpdate();
		long id;
		try (ResultSet keys = run.getGeneratedKeys()) {
			keys.next();
			id = keys.getLong(1);
		}

		name.setString(1, "Run " + id);
		name.setLong(2, id);
		name.addBatch();

		parameters.setLong(1, id);
		parameters.setInt(2, 0);
		parameters.setInt(3, minutes / 60);
		parameters.setInt(4, minutes % 60);
		parameters.setInt(5, speed);
		parameters.setBigDecimal(6, decimal(interval));
		parameters.setString(7, multipliers.entrySet().stream()
				.map(entry -> "\"" + entry.getKey().machineName() + "\":" + decimal(entry.getValue()))
				.collect(Collectors.joining(",", "{", "}")));
		parameters.addBatch();

		for (Machine one : Machine.values()) {
			machine.setLong(1, id);
			machine.setString(2, one.machineName());
			machine.setDouble(3, energies.get(one));
			machine.setInt(4, random.nextInt(4));
			machine.setInt(5, generated);
			machine.addBatch();
		}

		for (int i = 0; i < generated; i++) {
			parcel.setLong(1, id);
			parcel.setInt(2, i + 1);
			parcel.setString(3, PackageColor.values()[random.nextInt(PackageColor.values().length)].name());
			parcel.setLong(4, i * intervalMicros);
			if (i < generated - 2) {
				parcel.setLong(5, i * intervalMicros + 3 * MICROS_PER_MINUTE);
			}
			else {
				parcel.setNull(5, java.sql.Types.BIGINT);
			}
			parcel.addBatch();
		}
	}

	private static java.math.BigDecimal decimal(int tenths) {
		return java.math.BigDecimal.valueOf(tenths, 1);
	}

	/** A JSON array of numbers. */
	private static String array(List<?> values) {
		return values.stream().map(String::valueOf).collect(Collectors.joining(",", "[", "]"));
	}
}
