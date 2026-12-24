package com.SE.Vibe.Coding_Base.simulation;

import com.SE.Vibe.Coding_Base.simulation.SimulationViews.ConfigView;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.Details;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.MachineView;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.ResultView;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.Summary;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;

/** Hand-written SQL for the tables simulation, sim_config, sim_machine and sim_machine_result. */
@Repository
public class SimulationRepository {

	private final JdbcTemplate jdbc;

	public SimulationRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	// ---- writes ----

	public long insertSimulation(String name, boolean full, String machineKeys, LocalDateTime start) {
		return insert("INSERT INTO simulation (name, state, full_simulation, machine_keys, start_time) VALUES (?, 'RUNNING', ?, ?, ?)",
				name, full, machineKeys, Timestamp.valueOf(start));
	}

	/** Inserts a configuration owned by a run (machineId null) or by a slot (simulationId null). */
	public long insertConfig(Long simulationId, Long machineId, ConfigView c) {
		return insert("INSERT INTO sim_config (simulation_id, sim_machine_id, speed_modifier, error_chance, "
				+ "non_recoverable_error_chance, max_retries_per_package, error_recovery_time_ms, random_seed, "
				+ "red_packages_count, blue_packages_count, package_order, verbose_log, process_name) "
				+ "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
				simulationId, machineId, c.speedModifier(), c.errorChance(), c.nonRecoverableErrorChance(),
				c.maxRetriesPerPackage(), c.errorRecoveryTimeMs(), c.randomSeed(), c.redPackagesCount(),
				c.bluePackagesCount(), c.packageOrder(), c.verboseLog(), c.processName());
	}

	public long insertMachine(long simulationId, String slotKey, String name, int slotIndex) {
		return insert("INSERT INTO sim_machine (simulation_id, slot_key, name, slot_index) VALUES (?, ?, ?, ?)",
				simulationId, slotKey, name, slotIndex);
	}

	public void updateMachine(long machineId, String currentState, boolean running, SlotAttributes a) {
		jdbc.update("UPDATE sim_machine SET current_state = ?, running = ?, item_grabbed = ?, oven_light = ?, "
				+ "item_in_oven = ?, saw_running = ?, turntable_position = ?, item_on_cantilever = ?, "
				+ "crane_position = ?, stored_items = ? WHERE id = ?",
				currentState, running, a.isItemGrabbed(), a.isOvenLight(), a.isItemInOven(), a.isSawRunning(),
				a.getTurntablePosition().name(), a.isItemOnCantilever(), a.getCranePosition().name(),
				a.getStoredItems(), machineId);
	}

	/** Stores the log window of a slot, one line per row of text. */
	public void saveLog(long machineId, List<String> lines) {
		jdbc.update("UPDATE sim_machine SET action_log = ? WHERE id = ?", String.join("\n", lines), machineId);
	}

	/** Writes the result of a started slot; the first call creates the row. */
	public void saveResult(long machineId, SlotResult r, long realDurationMs, long duration) {
		jdbc.update("MERGE INTO sim_machine_result (sim_machine_id, machine_name, processed_packages_count, error_count, "
				+ "downtime_ms, simulated_duration_ms, real_duration_ms, consumption, throughput, duration) "
				+ "KEY (sim_machine_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
				machineId, r.machineName(), r.processed(), r.errorCount(), r.downtimeMs(), r.plantDurationMs(),
				realDurationMs, r.consumptionWh(), r.throughput(), duration);
	}

	public void updateSimulation(long id, String state, String failureReason, long duration, long totalConsumption,
			long avgConsumption, int countMachines) {
		jdbc.update("UPDATE simulation SET state = ?, failure_reason = ?, duration = ?, total_consumption = ?, "
				+ "avg_consumption = ?, count_machines = ? WHERE simulation_id = ?",
				state, failureReason, duration, totalConsumption, avgConsumption, countMachines, id);
	}

	private long insert(String sql, Object... args) {
		GeneratedKeyHolder keys = new GeneratedKeyHolder();
		jdbc.update(con -> {
			PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
			for (int i = 0; i < args.length; i++) {
				ps.setObject(i + 1, args[i]);
			}
			return ps;
		}, keys);
		return keys.getKey().longValue();
	}

	// ---- reads ----

	public List<Summary> findSummaries() {
		return jdbc.query("SELECT * FROM simulation ORDER BY simulation_id", (rs, n) -> summary(rs));
	}

	public Optional<Summary> findSummary(long id) {
		return jdbc.query("SELECT * FROM simulation WHERE simulation_id = ?", (rs, n) -> summary(rs), id).stream().findFirst();
	}

	public Optional<Details> findDetails(long id) {
		return findDetails(id, true);
	}

	/** The run with its slots; {@code withLogs} false leaves {@code actionLog} null. */
	public Optional<Details> findDetails(long id, boolean withLogs) {
		Optional<Summary> found = findSummary(id);
		if (found.isEmpty()) {
			return Optional.empty();
		}
		Summary s = found.get();
		ConfigView config = jdbc.query("SELECT * FROM sim_config WHERE simulation_id = ?", (rs, n) -> config(rs), id)
				.stream().findFirst().orElseThrow();
		List<MachineView> machines = new ArrayList<>();
		for (Map<String, Object> row : jdbc.queryForList("SELECT * FROM sim_machine WHERE simulation_id = ? ORDER BY slot_index", id)) {
			long machineId = ((Number) row.get("ID")).longValue();
			ConfigView copy = jdbc.query("SELECT * FROM sim_config WHERE sim_machine_id = ?", (rs, n) -> config(rs), machineId)
					.stream().findFirst().orElse(null);
			ResultView result = jdbc.query("SELECT * FROM sim_machine_result WHERE sim_machine_id = ?",
					(rs, n) -> new ResultView(rs.getString("machine_name"), rs.getInt("processed_packages_count"),
							rs.getInt("error_count"), rs.getLong("downtime_ms"), rs.getLong("simulated_duration_ms"),
							rs.getLong("real_duration_ms"), rs.getLong("consumption"), rs.getDouble("throughput"),
							rs.getLong("duration")), machineId).stream().findFirst().orElse(null);
			String slotKey = (String) row.get("SLOT_KEY");
			List<String> actionLog = withLogs ? readLog(machineId) : null;
			machines.add(new MachineView(machineId, (String) row.get("NAME"), slotKey, ((Number) row.get("SLOT_INDEX")).intValue(),
					(String) row.get("CURRENT_STATE"), (Boolean) row.get("RUNNING"), attributes(slotKey, row), copy, result,
					actionLog));
		}
		return Optional.of(new Details(s.simulationId(), s.name(), s.state(), s.failureReason(), s.fullSimulation(),
				s.machineKeys(), s.startTime(), s.duration(), s.totalConsumption(), s.avgConsumption(), s.countMachines(),
				config, machines));
	}

	private List<String> readLog(long machineId) {
		String text = jdbc.queryForObject("SELECT action_log FROM sim_machine WHERE id = ?", String.class, machineId);
		return text == null || text.isEmpty() ? List.of() : List.of(text.split("\n"));
	}

	/** The internal attributes of the slot's type (Table 5.1); empty for slots that have none. */
	private static Map<String, Object> attributes(String slotKey, Map<String, Object> row) {
		Map<String, Object> a = new LinkedHashMap<>();
		switch (slotKey) {
			case Slots.VACUUM_GRIPPER_1, Slots.VACUUM_GRIPPER_2 -> a.put("itemGrabbed", row.get("ITEM_GRABBED"));
			case Slots.MULTI_PROCESSING -> {
				a.put("ovenLight", row.get("OVEN_LIGHT"));
				a.put("itemInOven", row.get("ITEM_IN_OVEN"));
				a.put("sawRunning", row.get("SAW_RUNNING"));
				a.put("turntablePosition", row.get("TURNTABLE_POSITION"));
			}
			case Slots.HIGH_BAY -> {
				a.put("itemOnCantilever", row.get("ITEM_ON_CANTILEVER"));
				a.put("cranePosition", row.get("CRANE_POSITION"));
				a.put("storedItems", row.get("STORED_ITEMS"));
			}
			default -> {
			}
		}
		return a;
	}

	private static Summary summary(ResultSet rs) throws SQLException {
		return new Summary(rs.getLong("simulation_id"), rs.getString("name"), rs.getString("state"),
				rs.getString("failure_reason"), rs.getBoolean("full_simulation"), rs.getString("machine_keys"),
				rs.getTimestamp("start_time").toLocalDateTime().toString(), rs.getLong("duration"),
				rs.getLong("total_consumption"), rs.getLong("avg_consumption"), rs.getInt("count_machines"));
	}

	private static ConfigView config(ResultSet rs) throws SQLException {
		return new ConfigView(rs.getInt("speed_modifier"), rs.getDouble("error_chance"),
				rs.getDouble("non_recoverable_error_chance"), rs.getInt("max_retries_per_package"),
				rs.getLong("error_recovery_time_ms"), rs.getLong("random_seed"), rs.getInt("red_packages_count"),
				rs.getInt("blue_packages_count"), rs.getString("package_order"), rs.getBoolean("verbose_log"),
				rs.getString("process_name"));
	}
}
