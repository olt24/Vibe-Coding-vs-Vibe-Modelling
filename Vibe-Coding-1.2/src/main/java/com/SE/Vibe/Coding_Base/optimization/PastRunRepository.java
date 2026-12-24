package com.SE.Vibe.Coding_Base.optimization;

import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;
import java.util.function.Consumer;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.springframework.stereotype.Component;

/** What the optimization reads of the stored runs. It writes nothing. */
@Component
public class PastRunRepository {

	// In both queries the first columns after the ID are the parameter vector, in the order of OPT-3 step 2.
	private static final String SELECT_BASIS = "SELECT r.id, r.vector_g, r.vector_sorting_line_01,"
			+ " r.vector_conveyor_belt_01, r.vector_vacuum_gripper_01, r.vector_vacuum_gripper_02,"
			+ " r.vector_multi_processing_01, r.vector_high_bay_01, p.simulation_days, p.simulation_hours,"
			+ " p.simulation_minutes, p.speed_multiplier"
			+ " FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id WHERE r.id = ?";

	// Every stored run, whether or not it has ended; the figures of one without results are null.
	private static final String SELECT_PAST_RUNS = "SELECT r.id, r.vector_g, r.vector_sorting_line_01,"
			+ " r.vector_conveyor_belt_01, r.vector_vacuum_gripper_01, r.vector_vacuum_gripper_02,"
			+ " r.vector_multi_processing_01, r.vector_high_bay_01, r.generated_packages, r.total_energy,"
			+ " p.simulation_days, p.simulation_hours, p.simulation_minutes"
			+ " FROM simulation_run r JOIN simulation_parameters p ON p.run_id = r.id";

	private static final int FIRST_VECTOR_COLUMN = 2;
	private static final int VECTOR_LENGTH = 1 + RunParameters.VECTOR_ORDER.size();

	/** The run that suggestions are asked for: its parameters, and its vector in tenths. */
	record Basis(RunParameters parameters, int[] vector) {
	}

	private final Database database;

	public PastRunRepository(Database database) {
		this.database = database;
	}

	Optional<Basis> basis(long id) throws SQLException {
		try (Connection connection = database.connection();
				PreparedStatement query = connection.prepareStatement(SELECT_BASIS)) {
			query.setLong(1, id);
			try (ResultSet row = query.executeQuery()) {
				if (!row.next()) {
					return Optional.empty();
				}
				int[] vector = vector(row);
				RunParameters parameters = parameters(row.getInt("simulation_days"), row.getInt("simulation_hours"),
						row.getInt("simulation_minutes"), row.getInt("speed_multiplier"), vector);
				return Optional.of(new Basis(parameters, vector));
			}
		}
	}

	/** Gives every stored run to the consumer, one at a time, with one query (PER-4). */
	void forEach(Consumer<PastRun> consumer) throws SQLException {
		try (Connection connection = database.connection();
				PreparedStatement query = connection.prepareStatement(SELECT_PAST_RUNS);
				ResultSet row = query.executeQuery()) {
			while (row.next()) {
				int minutes = (row.getInt("simulation_days") * 24 + row.getInt("simulation_hours")) * 60
						+ row.getInt("simulation_minutes");
				// Both read 0 where they are null, which is what a run without results counts as (I-14).
				consumer.accept(new PastRun(row.getLong("id"), vector(row), row.getLong("generated_packages"),
						row.getDouble("total_energy"), minutes));
			}
		}
	}

	/** Parameters with this T and s, and the g and multipliers of this vector. */
	static RunParameters parameters(int days, int hours, int minutes, int speed, int[] vector) {
		Map<String, BigDecimal> multipliers = new LinkedHashMap<>();
		for (Machine machine : Machine.values()) {
			multipliers.put(machine.machineName(),
					BigDecimal.valueOf(vector[1 + RunParameters.VECTOR_ORDER.indexOf(machine)], 1));
		}
		return new RunParameters(days, hours, minutes, speed, BigDecimal.valueOf(vector[0], 1), multipliers);
	}

	private static int[] vector(ResultSet row) throws SQLException {
		int[] vector = new int[VECTOR_LENGTH];
		for (int i = 0; i < VECTOR_LENGTH; i++) {
			vector[i] = row.getBigDecimal(FIRST_VECTOR_COLUMN + i).movePointRight(1).intValueExact();
		}
		return vector;
	}
}
