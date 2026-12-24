package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.InternalState;
import com.SE.Vibe.Coding_Base.simulation.SlotKey;
import com.SE.Vibe.Coding_Base.simulation.SlotResult;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimConfigView;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimMachineView;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimResultView;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import java.sql.PreparedStatement;
import java.sql.Statement;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

/** Hand-written SQL for simulation runs, their configuration copies, slots and results. Runs are never deleted. */
@Repository
public class SimulationRepository {

	/** Identifiers of a stored run: the run and its slots in the order of {@link RunConfig#slots()}. */
	public record InsertedRun(long simulationId, List<Long> simMachineIds) {
	}

	private final JdbcTemplate jdbc;

	public SimulationRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	// ------------------------------------------------------------------ writes

	public InsertedRun insertRun(RunConfig c, LocalDateTime start) {
		long simulationId = insertReturningId(
				"INSERT INTO simulation (name, state, failure_reason, full_simulation, machine_keys, start_time, duration, "
						+ "total_consumption, avg_consumption, count_machines) VALUES (?, 'RUNNING', '', ?, ?, ?, 0, 0, 0, ?)",
				c.name(), c.fullRun(), c.machineKeys(), Timestamp.valueOf(start), c.slots().size());
		insertConfig(simulationId, null, c, null);
		List<Long> ids = new ArrayList<>();
		int index = 0;
		for (SlotKey slot : c.slots()) {
			long id = insertReturningId(
					"INSERT INTO sim_machine (simulation_id, slot_index, slot_key, name, current_state, running) "
							+ "VALUES (?, ?, ?, ?, 'INIT', FALSE)",
					simulationId, index++, slot.key(), slot.machineName());
			insertConfig(simulationId, id, c, slot.processName());
			updateSlot(id, "INIT", false, new InternalState().snapshot(), slot);
			ids.add(id);
		}
		return new InsertedRun(simulationId, ids);
	}

	private void insertConfig(long simulationId, Long simMachineId, RunConfig c, String processName) {
		jdbc.update("INSERT INTO sim_config (simulation_id, sim_machine_id, speed_modifier, error_chance, "
				+ "non_recoverable_error_chance, max_retries_per_package, error_recovery_time_ms, random_seed, "
				+ "red_packages_count, blue_packages_count, package_order, verbose_log, process_name) "
				+ "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", simulationId, simMachineId, c.speed(),
				c.errorChancePercent() / 100.0, c.nonRecoverableErrorChancePercent() / 100.0, c.maxRetriesPerPackage(),
				c.errorRecoveryTimeSec() * 1000, c.randomSeed(), c.redPackagesCount(), c.bluePackagesCount(),
				c.packageOrder().name(), c.verboseLog(), processName);
	}

	public void updateRun(long simulationId, String state, String failureReason, int duration, long totalConsumption,
			long avgConsumption, int countMachines) {
		jdbc.update("UPDATE simulation SET state = ?, failure_reason = ?, duration = ?, total_consumption = ?, "
				+ "avg_consumption = ?, count_machines = ? WHERE id = ?", state, failureReason, duration, totalConsumption,
				avgConsumption, countMachines, simulationId);
	}

	public void updateSlot(long simMachineId, String currentState, boolean running, InternalState.Snapshot s, SlotKey slot) {
		Boolean grabbed = null, oven = null, inOven = null, saw = null, cantilever = null;
		String turntable = null, crane = null;
		Integer stored = null;
		switch (slot) {
			case VACUUM_GRIPPER_1, VACUUM_GRIPPER_2 -> grabbed = s.itemGrabbed();
			case MULTI_PROCESSING -> {
				oven = s.ovenLight();
				inOven = s.itemInOven();
				saw = s.sawRunning();
				turntable = s.turntablePosition().name();
			}
			case HIGH_BAY -> {
				cantilever = s.itemOnCantilever();
				crane = s.cranePosition().name();
				stored = s.storedItems();
			}
			default -> {
			}
		}
		jdbc.update("UPDATE sim_machine SET current_state = ?, running = ?, item_grabbed = ?, oven_light = ?, item_in_oven = ?, "
				+ "saw_running = ?, turntable_position = ?, item_on_cantilever = ?, crane_position = ?, stored_items = ? "
				+ "WHERE id = ?", currentState, running, grabbed, oven, inOven, saw, turntable, cantilever, crane, stored,
				simMachineId);
	}

	/** Stores the log window of a slot (lines joined by newlines). */
	public void updateActionLog(long simMachineId, List<String> lines) {
		jdbc.update("UPDATE sim_machine SET action_log = ? WHERE id = ?", String.join("\n", lines), simMachineId);
	}

	/** Inserts or updates the result of a started slot. */
	public void upsertResult(long simMachineId, String machineName, SlotResult r, long realDurationMs, int duration) {
		jdbc.update("MERGE INTO sim_machine_result (sim_machine_id, machine_name, processed_packages_count, "
				+ "total_packages_count, error_count, downtime_ms, simulated_duration_ms, real_duration_ms, consumption, "
				+ "throughput, duration) KEY (sim_machine_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", simMachineId,
				machineName, r.processed(), r.total(), r.errorCount(), r.downtimeMs(), r.simulatedDurationMs(), realDurationMs,
				r.consumptionWh(), r.throughput(), duration);
	}

	private long insertReturningId(String sql, Object... args) {
		KeyHolder keys = new GeneratedKeyHolder();
		jdbc.update(con -> {
			PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
			for (int i = 0; i < args.length; i++) {
				ps.setObject(i + 1, args[i]);
			}
			return ps;
		}, keys);
		return ((Number) keys.getKeys().get("ID")).longValue();
	}

	// ------------------------------------------------------------------ reads

	/** All runs, oldest first, without their slots. */
	public List<SimulationView> findAllSummaries() {
		Map<Long, SimConfigView> configs = new HashMap<>();
		for (Map<String, Object> row : jdbc.queryForList("SELECT * FROM sim_config WHERE sim_machine_id IS NULL")) {
			configs.put(((Number) row.get("SIMULATION_ID")).longValue(), config(row));
		}
		List<SimulationView> list = new ArrayList<>();
		for (Map<String, Object> row : jdbc.queryForList("SELECT * FROM simulation ORDER BY id")) {
			long id = ((Number) row.get("ID")).longValue();
			list.add(simulation(row, configs.get(id), null));
		}
		return list;
	}

	public Optional<SimulationView> find(long simulationId) {
		List<Map<String, Object>> runs = jdbc.queryForList("SELECT * FROM simulation WHERE id = ?", simulationId);
		if (runs.isEmpty()) {
			return Optional.empty();
		}
		SimConfigView runConfig = config(jdbc.queryForList(
				"SELECT * FROM sim_config WHERE simulation_id = ? AND sim_machine_id IS NULL", simulationId).get(0));
		Map<Long, SimConfigView> slotConfigs = new HashMap<>();
		for (Map<String, Object> row : jdbc.queryForList(
				"SELECT * FROM sim_config WHERE simulation_id = ? AND sim_machine_id IS NOT NULL", simulationId)) {
			slotConfigs.put(((Number) row.get("SIM_MACHINE_ID")).longValue(), config(row));
		}
		Map<Long, SimResultView> results = new HashMap<>();
		for (Map<String, Object> row : jdbc.queryForList("SELECT r.* FROM sim_machine_result r JOIN sim_machine m "
				+ "ON m.id = r.sim_machine_id WHERE m.simulation_id = ?", simulationId)) {
			results.put(((Number) row.get("SIM_MACHINE_ID")).longValue(), result(row));
		}
		List<SimMachineView> machines = new ArrayList<>();
		for (Map<String, Object> row : jdbc.queryForList(
				"SELECT * FROM sim_machine WHERE simulation_id = ? ORDER BY slot_index", simulationId)) {
			long id = ((Number) row.get("ID")).longValue();
			machines.add(new SimMachineView(id, (String) row.get("SLOT_KEY"), (String) row.get("NAME"),
					(String) row.get("CURRENT_STATE"), Boolean.TRUE.equals(row.get("RUNNING")), slotConfigs.get(id),
					internal(row), results.get(id), actionLog(row)));
		}
		return Optional.of(simulation(runs.get(0), runConfig, machines));
	}

	private static SimulationView simulation(Map<String, Object> row, SimConfigView config, List<SimMachineView> machines) {
		return new SimulationView(((Number) row.get("ID")).longValue(), (String) row.get("NAME"), (String) row.get("STATE"),
				(String) row.get("FAILURE_REASON"), Boolean.TRUE.equals(row.get("FULL_SIMULATION")),
				(String) row.get("MACHINE_KEYS"), ((Timestamp) row.get("START_TIME")).toLocalDateTime().toString(),
				((Number) row.get("DURATION")).intValue(), ((Number) row.get("TOTAL_CONSUMPTION")).longValue(),
				((Number) row.get("AVG_CONSUMPTION")).longValue(), ((Number) row.get("COUNT_MACHINES")).intValue(), config,
				machines);
	}

	private static SimConfigView config(Map<String, Object> r) {
		return new SimConfigView(((Number) r.get("SPEED_MODIFIER")).intValue(), ((Number) r.get("ERROR_CHANCE")).doubleValue(),
				((Number) r.get("NON_RECOVERABLE_ERROR_CHANCE")).doubleValue(),
				((Number) r.get("MAX_RETRIES_PER_PACKAGE")).intValue(), ((Number) r.get("ERROR_RECOVERY_TIME_MS")).intValue(),
				((Number) r.get("RANDOM_SEED")).longValue(), ((Number) r.get("RED_PACKAGES_COUNT")).intValue(),
				((Number) r.get("BLUE_PACKAGES_COUNT")).intValue(), (String) r.get("PACKAGE_ORDER"),
				Boolean.TRUE.equals(r.get("VERBOSE_LOG")), (String) r.get("PROCESS_NAME"));
	}

	private static SimResultView result(Map<String, Object> r) {
		return new SimResultView(((Number) r.get("ID")).longValue(), (String) r.get("MACHINE_NAME"),
				((Number) r.get("PROCESSED_PACKAGES_COUNT")).intValue(), ((Number) r.get("TOTAL_PACKAGES_COUNT")).intValue(),
				((Number) r.get("ERROR_COUNT")).intValue(), ((Number) r.get("DOWNTIME_MS")).longValue(),
				((Number) r.get("SIMULATED_DURATION_MS")).longValue(), ((Number) r.get("REAL_DURATION_MS")).longValue(),
				((Number) r.get("CONSUMPTION")).longValue(), ((Number) r.get("THROUGHPUT")).doubleValue(),
				((Number) r.get("DURATION")).intValue());
	}

	private static List<String> actionLog(Map<String, Object> row) {
		Object text = row.get("ACTION_LOG");
		if (text == null || text.toString().isEmpty()) {
			return List.of();
		}
		return List.of(text.toString().split("\n", -1));
	}

	/** Only the internal attributes the slot's type has (Table 5.1). */
	private static Map<String, Object> internal(Map<String, Object> r) {
		Map<String, Object> m = new LinkedHashMap<>();
		put(m, "itemGrabbed", r.get("ITEM_GRABBED"));
		put(m, "ovenLight", r.get("OVEN_LIGHT"));
		put(m, "itemInOven", r.get("ITEM_IN_OVEN"));
		put(m, "sawRunning", r.get("SAW_RUNNING"));
		put(m, "turntablePosition", r.get("TURNTABLE_POSITION"));
		put(m, "itemOnCantilever", r.get("ITEM_ON_CANTILEVER"));
		put(m, "cranePosition", r.get("CRANE_POSITION"));
		put(m, "storedItems", r.get("STORED_ITEMS"));
		return m;
	}

	private static void put(Map<String, Object> m, String key, Object value) {
		if (value != null) {
			m.put(key, value);
		}
	}
}
