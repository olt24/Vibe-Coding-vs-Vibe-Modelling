package com.SE.Vibe.Coding_Base.simulation.run;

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
import java.util.Random;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;

/** What the tests of runs share: parameters, engine runs and a look into the tables. */
public final class StoredRuns {

	private StoredRuns() {
	}

	/** The parameter JSON with every m = 1.0. */
	public static String json(int minutes, int speed, String g) {
		return "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":" + minutes
				+ ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + g
				+ ",\"machinePowerMultipliers\":{\"SortingLine01\":1.0,\"VacuumGripper02\":1.0,"
				+ "\"ConveyorBelt01\":1.0,\"VacuumGripper01\":1.0,\"MultiProcessing01\":1.0,\"HighBay01\":1.0}}";
	}

	public static RunParameters parameters(int minutes, int speed, String g) {
		return RunParameters.parse(json(minutes, speed, g));
	}

	/** An engine run of these parameters to its end. */
	static SimulationEngine simulate(RunParameters parameters) {
		SimulationEngine engine = new SimulationEngine(parameters.toEngineParameters(), new Random(3));
		engine.advanceTo(parameters.durationMinutes() * 60_000_000L);
		return engine;
	}

	static Database open(String url) {
		return new Database(new DatabaseProperties(url, "sa", ""));
	}

	static Database memory() {
		return open("jdbc:h2:mem:runs-" + System.nanoTime() + ";DB_CLOSE_DELAY=-1");
	}

	/** The rows a query gives, each as its columns by lower-case name. */
	public static List<Map<String, Object>> rows(Connection connection, PreparedStatement query) throws SQLException {
		try (ResultSet result = query.executeQuery()) {
			ResultSetMetaData columns = result.getMetaData();
			List<Map<String, Object>> rows = new ArrayList<>();
			while (result.next()) {
				Map<String, Object> row = new LinkedHashMap<>();
				for (int i = 1; i <= columns.getColumnCount(); i++) {
					row.put(columns.getColumnLabel(i).toLowerCase(Locale.ROOT), result.getObject(i));
				}
				rows.add(row);
			}
			return rows;
		}
	}

	public static List<Map<String, Object>> select(Database database, String sql, Object... values)
			throws SQLException {
		try (Connection connection = database.connection();
				PreparedStatement query = connection.prepareStatement(sql)) {
			for (int i = 0; i < values.length; i++) {
				query.setObject(i + 1, values[i]);
			}
			return rows(connection, query);
		}
	}

	/** The run's row in {@code simulation_run}. */
	static Map<String, Object> run(Database database, long id) throws SQLException {
		return select(database, "SELECT * FROM simulation_run WHERE id = ?", id).get(0);
	}

	static long count(Database database, String sql, Object... values) throws SQLException {
		return ((Number) select(database, sql, values).get(0).values().iterator().next()).longValue();
	}
}
