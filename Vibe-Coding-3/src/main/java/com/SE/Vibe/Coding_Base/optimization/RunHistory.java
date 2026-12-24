package com.SE.Vibe.Coding_Base.optimization;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.EnumMap;
import java.util.Map;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.springframework.stereotype.Component;

/** What the optimization reads of the stored runs. It only reads. */
@Component
class RunHistory {

	/** The columns of the parameter vector of SRS OPT-3, in its order. They come first in both queries. */
	private static final String VECTOR_COLUMNS = "r.package_generation_interval, r.m_sorting_line_01, "
			+ "r.m_conveyor_belt_01, r.m_vacuum_gripper_01, r.m_vacuum_gripper_02, r.m_multi_processing_01, "
			+ "r.m_high_bay_01";

	/** The parts of the configured duration, T. */
	private static final String PARAMETER_COLUMNS = "p.simulation_days, p.simulation_hours, p.simulation_minutes";

	private static final String FROM = " FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id ";

	private static final String SELECT_ONE = "SELECT " + VECTOR_COLUMNS + ", " + PARAMETER_COLUMNS
			+ ", p.speed_multiplier" + FROM + "WHERE r.id = ?";

	/**
	 * Every stored run, ended or not (PLAN.md I-14), in ID order. It has no values, so nothing is ever put
	 * into its text.
	 */
	private static final String SELECT_ALL = "SELECT " + VECTOR_COLUMNS + ", " + PARAMETER_COLUMNS
			+ ", r.generated_packages, r.total_energy_wh" + FROM + "ORDER BY r.id";

	private final Database database;

	RunHistory(Database database) {
		this.database = database;
	}

	/** The parameters of the run with this ID, if one is stored. */
	Optional<RunParameters> parametersOf(long id) throws SQLException {
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection.prepareStatement(SELECT_ONE)) {
			statement.setLong(1, id);
			try (ResultSet row = statement.executeQuery()) {
				if (!row.next()) {
					return Optional.empty();
				}
				int[] vector = vector(row);
				Map<Machine, Integer> multipliers = new EnumMap<>(Machine.class);
				for (int i = 1; i < vector.length; i++) {
					multipliers.put(RunParameters.VECTOR_ORDER.get(i - 1), vector[i]);
				}
				return Optional.of(new RunParameters(row.getInt("simulation_days"), row.getInt("simulation_hours"),
						row.getInt("simulation_minutes"), row.getInt("speed_multiplier"), vector[0], multipliers));
			}
		}
	}

	/** All stored runs, read with one query. */
	PastRuns all() throws SQLException {
		PastRuns.Builder runs = PastRuns.builder();
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection.prepareStatement(SELECT_ALL);
				ResultSet row = statement.executeQuery()) {
			while (row.next()) {
				int minutes = row.getInt("simulation_days") * 24 * 60 + row.getInt("simulation_hours") * 60
						+ row.getInt("simulation_minutes");
				// Both are null for a run without results, and are then read as 0 (PLAN.md I-14).
				runs.add(vector(row), minutes, row.getInt("generated_packages"), row.getDouble("total_energy_wh"));
			}
		}
		return runs.build();
	}

	/** The vector of a row in tenths, exactly as stored. */
	private static int[] vector(ResultSet row) throws SQLException {
		int[] vector = new int[PastRuns.VECTOR_LENGTH];
		for (int i = 0; i < vector.length; i++) {
			vector[i] = row.getBigDecimal(i + 1).movePointRight(1).intValueExact();
		}
		return vector;
	}
}
