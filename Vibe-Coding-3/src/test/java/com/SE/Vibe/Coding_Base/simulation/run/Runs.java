package com.SE.Vibe.Coding_Base.simulation.run;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.twin.Machine;

/** Helpers for the tests of runs. */
final class Runs {

	private Runs() {
	}

	/** A request body: T in minutes, s and g, with every multiplier 1. */
	static String body(int minutes, int speed, String interval) {
		return body("0", "0", Integer.toString(minutes), Integer.toString(speed), interval, "1.0");
	}

	/** A request body with each value as written, and the same multiplier for every machine. */
	static String body(String days, String hours, String minutes, String speed, String interval,
			String multiplier) {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":").append(multiplier);
		}
		return "{\"simulationDays\":" + days + ",\"simulationHours\":" + hours + ",\"simulationMinutes\":"
				+ minutes + ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + interval
				+ ",\"machinePowerMultipliers\":{" + multipliers + "}}";
	}

	static RunParameters parameters(int minutes, int speed, String interval) {
		return RunParametersParser.parse(body(minutes, speed, interval));
	}

	/** A database of its own in memory. */
	static Database memoryDatabase() {
		return database("jdbc:h2:mem:runs-" + UUID.randomUUID() + ";DB_CLOSE_DELAY=-1");
	}

	static Database fileDatabase(Path directory) {
		return database(fileUrl(directory));
	}

	static String fileUrl(Path directory) {
		return "jdbc:h2:file:" + directory.resolve("ftdt").toAbsolutePath().toString().replace('\\', '/')
				+ ";DB_CLOSE_ON_EXIT=FALSE";
	}

	private static Database database(String url) {
		DatabaseProperties properties = new DatabaseProperties();
		properties.setUrl(url);
		return new Database(properties);
	}

	/** Changes the database for a test, for example to make it refuse a write. */
	static void change(Database database, String statement) {
		try (Connection connection = database.getConnection();
				PreparedStatement change = connection.prepareStatement(statement)) {
			change.execute();
		}
		catch (SQLException ex) {
			throw new AssertionError(ex);
		}
	}

	/** The rows of a query, each a map from the column name in lower case to its value. */
	static List<Map<String, Object>> rows(Database database, String query, Object... values) {
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection.prepareStatement(query)) {
			for (int i = 0; i < values.length; i++) {
				statement.setObject(i + 1, values[i]);
			}
			try (ResultSet result = statement.executeQuery()) {
				ResultSetMetaData columns = result.getMetaData();
				List<Map<String, Object>> rows = new ArrayList<>();
				while (result.next()) {
					Map<String, Object> row = new LinkedHashMap<>();
					for (int i = 1; i <= columns.getColumnCount(); i++) {
						Object value = columns.getColumnTypeName(i).contains("LARGE OBJECT")
								? result.getString(i) : result.getObject(i);
						row.put(columns.getColumnLabel(i).toLowerCase(Locale.ROOT), value);
					}
					rows.add(row);
				}
				return rows;
			}
		}
		catch (SQLException ex) {
			throw new AssertionError(ex);
		}
	}

	/** The one row of a query. */
	static Map<String, Object> row(Database database, String query, Object... values) {
		List<Map<String, Object>> rows = rows(database, query, values);
		if (rows.size() != 1) {
			throw new AssertionError("expected one row, found " + rows.size() + " for " + query);
		}
		return rows.get(0);
	}

	static long count(Database database, String table) {
		return (Long) row(database, "SELECT COUNT(*) AS n FROM " + table).get("n");
	}

	/** Everything stored of all runs, for comparing. */
	static String everything(Database database) {
		return rows(database, "SELECT * FROM simulation_run ORDER BY id").toString()
				+ rows(database, "SELECT * FROM simulation_parameters ORDER BY run_id")
				+ rows(database, "SELECT * FROM machine_result ORDER BY run_id, machine_name")
				+ rows(database, "SELECT * FROM run_package ORDER BY run_id, package_id");
	}
}
