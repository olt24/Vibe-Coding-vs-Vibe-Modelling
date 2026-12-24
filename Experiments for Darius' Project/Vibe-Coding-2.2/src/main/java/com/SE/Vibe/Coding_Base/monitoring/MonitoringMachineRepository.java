package com.SE.Vibe.Coding_Base.monitoring;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;

/** Hand-written SQL for table monitoring_machine. */
@Repository
public class MonitoringMachineRepository {

	private final JdbcTemplate jdbc;

	public MonitoringMachineRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	public void deleteAll() {
		jdbc.update("DELETE FROM monitoring_machine");
	}

	/** Inserts a machine and sets its generated identifier. */
	public void insert(MonitoringMachine m) {
		Map<String, Object> cols = columns(m);
		String names = String.join(", ", cols.keySet());
		String marks = String.join(", ", cols.keySet().stream().map(k -> "?").toList());
		GeneratedKeyHolder keys = new GeneratedKeyHolder();
		jdbc.update(con -> {
			PreparedStatement ps = con.prepareStatement(
					"INSERT INTO monitoring_machine (" + names + ") VALUES (" + marks + ")",
					Statement.RETURN_GENERATED_KEYS);
			int i = 1;
			for (Object v : cols.values()) {
				ps.setObject(i++, v);
			}
			return ps;
		}, keys);
		m.setId(((Number) keys.getKeys().get("ID")).longValue());
	}

	/** Writes all attributes of an already inserted machine. */
	public void update(MonitoringMachine m) {
		Map<String, Object> cols = columns(m);
		String sets = String.join(", ", cols.keySet().stream().map(k -> k + " = ?").toList());
		List<Object> args = new ArrayList<>(cols.values());
		args.add(m.getId());
		jdbc.update("UPDATE monitoring_machine SET " + sets + " WHERE id = ?", args.toArray());
	}

	public List<MonitoringMachine> findAllInLineOrder() {
		return jdbc.query("SELECT * FROM monitoring_machine ORDER BY line_index, registration_index",
				(rs, n) -> map(rs));
	}

	private static Map<String, Object> columns(MonitoringMachine m) {
		Map<String, Object> c = new LinkedHashMap<>();
		c.put("machine_id", m.getMachineId());
		c.put("type_name", m.getName());
		c.put("line_index", m.getLineIndex());
		c.put("registration_index", m.getRegistrationIndex());
		c.put("display_name", m.getDisplayName());
		c.put("mqtt_topic", m.getMqttTopic());
		c.put("state", m.getState().name());
		c.put("temperature", m.getTemperature());
		c.put("rpm", m.getRpm());
		c.put("co2_per_event", m.getCo2PerEvent());
		c.put("electricity_kwh_per_event", m.getElectricityKwhPerEvent());
		c.put("last_maintenance", m.getLastMaintenance());
		c.put("maintenance_due", m.getMaintenanceDue());
		if (m instanceof MonitoringSortingLine s) {
			c.put("conveyor_running", s.isConveyorRunning());
			c.put("compressor_running", s.isCompressorRunning());
			c.put("act_red_ejector", s.isActRedEjector());
		} else if (m instanceof MonitoringVacuumGripper g) {
			c.put("act_vertical_up", g.isActVerticalUp());
			c.put("act_vertical_down", g.isActVerticalDown());
			c.put("act_rot_right", g.isActRotRight());
			c.put("act_rot_left", g.isActRotLeft());
			c.put("act_arm_out", g.isActArmOut());
			c.put("act_arm_in", g.isActArmIn());
			c.put("compressor_on", g.isCompressorOn());
			c.put("valve", g.isValve());
			c.put("rotation", g.getRotation());
			c.put("height", g.getHeight());
			c.put("forward_mm", g.getForward());
		} else if (m instanceof MonitoringConveyorBelt b) {
			c.put("forward_on", b.isForward());
			c.put("conveyor_running", b.isConveyorRunning());
		} else if (m instanceof MonitoringMultiProcessing p) {
			c.put("conveyor_running", p.isConveyorRunning());
			c.put("act_oven_inward", p.isActOvenInward());
			c.put("sens_oven", p.isSensOven());
			c.put("oven_light", p.isOvenLight());
			c.put("act_gripper_to_oven", p.isActGripperToOven());
			c.put("sens_turntable_pos_vacuum", p.isSensTurntablePosVacuum());
			c.put("act_rot_clockwise", p.isActRotClockwise());
			c.put("sens_turntable_pos_saw", p.isSensTurntablePosSaw());
			c.put("act_saw", p.isActSaw());
			c.put("conveyor_forward", p.isConveyorForward());
			c.put("compressor", p.isCompressor());
		} else if (m instanceof MonitoringHighBay h) {
			c.put("act_down", h.isActDown());
			c.put("act_up", h.isActUp());
			c.put("act_cantilever_forward", h.isActCantileverForward());
			c.put("act_cantilever_backward", h.isActCantileverBackward());
		} else {
			throw new IllegalArgumentException("Unknown machine class " + m.getClass());
		}
		return c;
	}

	private static MonitoringMachine map(ResultSet rs) throws SQLException {
		String type = rs.getString("type_name");
		MonitoringMachine m;
		switch (type) {
			case "SortingLine" -> {
				MonitoringSortingLine s = new MonitoringSortingLine();
				s.setConveyorRunning(rs.getBoolean("conveyor_running"));
				s.setCompressorRunning(rs.getBoolean("compressor_running"));
				s.setActRedEjector(rs.getBoolean("act_red_ejector"));
				m = s;
			}
			case "VacuumGripper" -> {
				MonitoringVacuumGripper g = new MonitoringVacuumGripper();
				g.setActVerticalUp(rs.getBoolean("act_vertical_up"));
				g.setActVerticalDown(rs.getBoolean("act_vertical_down"));
				g.setActRotRight(rs.getBoolean("act_rot_right"));
				g.setActRotLeft(rs.getBoolean("act_rot_left"));
				g.setActArmOut(rs.getBoolean("act_arm_out"));
				g.setActArmIn(rs.getBoolean("act_arm_in"));
				g.setCompressorOn(rs.getBoolean("compressor_on"));
				g.setValve(rs.getBoolean("valve"));
				g.setRotation(rs.getDouble("rotation"));
				g.setHeight(rs.getInt("height"));
				g.setForward(rs.getInt("forward_mm"));
				m = g;
			}
			case "ConveyorBelt" -> {
				MonitoringConveyorBelt b = new MonitoringConveyorBelt();
				b.setForward(rs.getBoolean("forward_on"));
				b.setConveyorRunning(rs.getBoolean("conveyor_running"));
				m = b;
			}
			case "MultiProcessingwithOven" -> {
				MonitoringMultiProcessing p = new MonitoringMultiProcessing();
				p.setConveyorRunning(rs.getBoolean("conveyor_running"));
				p.setActOvenInward(rs.getBoolean("act_oven_inward"));
				p.setSensOven(rs.getBoolean("sens_oven"));
				p.setOvenLight(rs.getBoolean("oven_light"));
				p.setActGripperToOven(rs.getBoolean("act_gripper_to_oven"));
				p.setSensTurntablePosVacuum(rs.getBoolean("sens_turntable_pos_vacuum"));
				p.setActRotClockwise(rs.getBoolean("act_rot_clockwise"));
				p.setSensTurntablePosSaw(rs.getBoolean("sens_turntable_pos_saw"));
				p.setActSaw(rs.getBoolean("act_saw"));
				p.setConveyorForward(rs.getBoolean("conveyor_forward"));
				p.setCompressor(rs.getBoolean("compressor"));
				m = p;
			}
			case "HighBay" -> {
				MonitoringHighBay h = new MonitoringHighBay();
				h.setActDown(rs.getBoolean("act_down"));
				h.setActUp(rs.getBoolean("act_up"));
				h.setActCantileverForward(rs.getBoolean("act_cantilever_forward"));
				h.setActCantileverBackward(rs.getBoolean("act_cantilever_backward"));
				m = h;
			}
			default -> throw new SQLException("Unknown machine type " + type);
		}
		m.setId(rs.getLong("id"));
		m.setMachineId(rs.getString("machine_id"));
		m.setName(type);
		m.setLineIndex(rs.getInt("line_index"));
		m.setRegistrationIndex(rs.getInt("registration_index"));
		m.setDisplayName(rs.getString("display_name"));
		m.setMqttTopic(rs.getString("mqtt_topic"));
		m.setState(MachineState.valueOf(rs.getString("state")));
		m.setTemperature(rs.getDouble("temperature"));
		m.setRpm(rs.getInt("rpm"));
		m.setCo2PerEvent(rs.getDouble("co2_per_event"));
		m.setElectricityKwhPerEvent(rs.getDouble("electricity_kwh_per_event"));
		m.setLastMaintenance(rs.getString("last_maintenance"));
		m.setMaintenanceDue(rs.getString("maintenance_due"));
		return m;
	}
}
