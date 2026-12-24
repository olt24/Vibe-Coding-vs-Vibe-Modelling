package com.SE.Vibe.Coding_Base.simulation;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;

/**
 * Access to the tables of the runs. A run is written and read as a whole, in one transaction each, so a
 * reader never sees a run half updated.
 */
@Repository
public class SimulationRepository {

	/** Column and name of each internal attribute of SRS Table 5.1. */
	private static final Map<String, String> ATTRIBUTES = attributeColumns();

	private final JdbcTemplate jdbc;

	public SimulationRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	/** Stores a new run and returns it with the generated identifiers. */
	@Transactional
	public Simulation insert(Simulation run) {
		SimConfig config = insert(run.config());
		long runId = insert("INSERT INTO simulation (name, run_state, failure_reason, full_simulation, machine_keys, "
				+ "start_time, duration, total_consumption, avg_consumption, count_machines, config_id) "
				+ "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", "simulation_id",
				run.name(), run.state().name(), run.failureReason(), run.fullSimulation(), run.machineKeys(),
				run.startTime(), run.duration(), run.totalConsumption(), run.avgConsumption(), run.countMachines(),
				config.id());
		List<SimMachineData> machines = new ArrayList<>();
		for (SimMachineData machine : run.machines()) {
			SimConfig copy = insert(machine.config());
			long id = insert("INSERT INTO sim_machine (simulation_id, line_index, slot_key, name, current_state, "
					+ "running, config_id) VALUES (?, ?, ?, ?, ?, ?, ?)", "id",
					runId, SlotType.byKey(machine.slotKey()).orElseThrow().lineIndex(), machine.slotKey(),
					machine.name(), machine.currentState(), machine.running(), copy.id());
			SimMachineData stored = new SimMachineData(id, machine.name(), machine.slotKey(), machine.currentState(),
					machine.running(), copy, machine.attributes(), machine.result(), machine.actionLog());
			writeState(stored);
			machines.add(stored);
		}
		return new Simulation(runId, run.name(), run.state(), run.failureReason(), run.fullSimulation(),
				run.machineKeys(), run.startTime(), run.duration(), run.totalConsumption(), run.avgConsumption(),
				run.countMachines(), config, List.copyOf(machines));
	}

	/** Writes what changes while a run is active: its state, totals, slots and results. */
	@Transactional
	public void update(Simulation run) {
		jdbc.update("UPDATE simulation SET run_state = ?, failure_reason = ?, duration = ?, total_consumption = ?, "
				+ "avg_consumption = ?, count_machines = ? WHERE simulation_id = ?",
				run.state().name(), run.failureReason(), run.duration(), run.totalConsumption(), run.avgConsumption(),
				run.countMachines(), run.simulationId());
		run.machines().forEach(this::writeState);
	}

	/** All runs, oldest first, without their action logs. */
	@Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
	public List<Simulation> findAll() {
		return jdbc.query("SELECT * FROM simulation ORDER BY simulation_id", (row, rowNumber) -> read(row, false));
	}

	@Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
	public Optional<Simulation> find(long simulationId) {
		return jdbc.query("SELECT * FROM simulation WHERE simulation_id = ?", (row, rowNumber) -> read(row, true),
				simulationId).stream().findFirst();
	}

	/** The number of runs of any status. */
	public int count() {
		return jdbc.queryForObject("SELECT COUNT(*) FROM simulation", Integer.class);
	}

	private void writeState(SimMachineData machine) {
		StringBuilder sql = new StringBuilder("UPDATE sim_machine SET current_state = ?, running = ?");
		List<Object> values = new ArrayList<>(List.of(machine.currentState(), machine.running()));
		machine.attributes().forEach((name, value) -> {
			sql.append(", ").append(ATTRIBUTES.get(name)).append(" = ?");
			values.add(value);
		});
		if (machine.actionLog() != null) {
			sql.append(", action_log = ?");
			values.add(String.join("\n", machine.actionLog()));
		}
		values.add(machine.id());
		jdbc.update(sql.append(" WHERE id = ?").toString(), values.toArray());
		SimMachineResult result = machine.result();
		if (result != null) {
			// Matched by slot, so a result keeps its identifier over later writes.
			jdbc.update("MERGE INTO sim_machine_result (sim_machine_id, machine_name, processed_packages_count, "
					+ "error_count, downtime_ms, simulated_duration_ms, real_duration_ms, duration, consumption, "
					+ "throughput) KEY (sim_machine_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
					machine.id(), result.machineName(), result.processedPackagesCount(), result.errorCount(),
					result.downtimeMs(), result.simulatedDurationMs(), result.realDurationMs(), result.duration(),
					result.consumption(), result.throughput());
		}
	}

	private SimConfig insert(SimConfig config) {
		long id = insert("INSERT INTO sim_config (speed_modifier, error_chance, non_recoverable_error_chance, "
				+ "max_retries_per_package, error_recovery_time_ms, random_seed, red_packages_count, "
				+ "blue_packages_count, package_order, verbose_log, process_name) "
				+ "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", "id",
				config.speedModifier(), config.errorChance(), config.nonRecoverableErrorChance(),
				config.maxRetriesPerPackage(), config.errorRecoveryTimeMs(), config.randomSeed(),
				config.redPackagesCount(), config.bluePackagesCount(), config.packageOrder().name(),
				config.verboseLog(), config.processName());
		return config.withId(id);
	}

	private long insert(String sql, String keyColumn, Object... values) {
		KeyHolder key = new GeneratedKeyHolder();
		jdbc.update(connection -> {
			PreparedStatement statement = connection.prepareStatement(sql, new String[] { keyColumn });
			for (int index = 0; index < values.length; index++) {
				statement.setObject(index + 1, values[index]);
			}
			return statement;
		}, key);
		return key.getKey().longValue();
	}

	private Simulation read(ResultSet row, boolean withLogs) throws SQLException {
		long id = row.getLong("simulation_id");
		List<SimMachineData> machines = jdbc.query(
				"SELECT * FROM sim_machine WHERE simulation_id = ? ORDER BY line_index",
				(machine, rowNumber) -> readMachine(machine, withLogs), id);
		return new Simulation(id, row.getString("name"), RunState.valueOf(row.getString("run_state")),
				row.getString("failure_reason"), row.getBoolean("full_simulation"), row.getString("machine_keys"),
				row.getString("start_time"), row.getLong("duration"), row.getLong("total_consumption"),
				row.getLong("avg_consumption"), row.getInt("count_machines"), readConfig(row.getLong("config_id")),
				machines);
	}

	private SimMachineData readMachine(ResultSet row, boolean withLog) throws SQLException {
		long id = row.getLong("id");
		String slotKey = row.getString("slot_key");
		Map<String, Object> attributes = SlotType.byKey(slotKey).orElseThrow().newMachine().internalAttributes();
		for (String name : attributes.keySet().toArray(String[]::new)) {
			attributes.put(name, row.getObject(ATTRIBUTES.get(name)));
		}
		SimMachineResult result = jdbc.query("SELECT * FROM sim_machine_result WHERE sim_machine_id = ?",
				(stored, rowNumber) -> readResult(stored), id).stream().findFirst().orElse(null);
		return new SimMachineData(id, row.getString("name"), slotKey, row.getString("current_state"),
				row.getBoolean("running"), readConfig(row.getLong("config_id")), attributes, result,
				withLog ? lines(row.getString("action_log")) : null);
	}

	private static List<String> lines(String text) {
		return text.isEmpty() ? List.of() : Arrays.asList(text.split("\n"));
	}

	private static SimMachineResult readResult(ResultSet row) throws SQLException {
		return new SimMachineResult(row.getLong("sim_machine_result_id"), row.getString("machine_name"),
				row.getInt("processed_packages_count"), row.getInt("error_count"), row.getLong("downtime_ms"),
				row.getLong("simulated_duration_ms"), row.getLong("real_duration_ms"), row.getLong("duration"),
				row.getLong("consumption"), row.getDouble("throughput"));
	}

	private SimConfig readConfig(long id) {
		return jdbc.queryForObject("SELECT * FROM sim_config WHERE id = ?",
				(row, rowNumber) -> new SimConfig(row.getLong("id"), row.getInt("speed_modifier"),
						row.getDouble("error_chance"), row.getDouble("non_recoverable_error_chance"),
						row.getInt("max_retries_per_package"), row.getLong("error_recovery_time_ms"),
						row.getInt("random_seed"), row.getInt("red_packages_count"),
						row.getInt("blue_packages_count"), PackageOrder.valueOf(row.getString("package_order")),
						row.getBoolean("verbose_log"), row.getString("process_name")),
				id);
	}

	private static Map<String, String> attributeColumns() {
		Map<String, String> columns = new LinkedHashMap<>();
		columns.put("itemGrabbed", "item_grabbed");
		columns.put("ovenLight", "oven_light");
		columns.put("itemInOven", "item_in_oven");
		columns.put("sawRunning", "saw_running");
		columns.put("turntablePosition", "turntable_position");
		columns.put("itemOnCantilever", "item_on_cantilever");
		columns.put("cranePosition", "crane_position");
		columns.put("storedItems", "stored_items");
		return columns;
	}
}
